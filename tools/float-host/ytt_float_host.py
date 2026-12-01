#!/usr/bin/env python3
"""Moves the floating player window on Hyprland while its bar is dragged.

Wayland doesn't let a page (or Chrome) move its own window; Hyprland does it
here. Chrome starts this program for the extension (native messaging):
  {"cmd": "start"}  the bar is pressed: the window follows the cursor
  {"cmd": "end"}    released
The window is the extension's own: class "chrome-<extension id>-<profile>",
titled "Floating player". Positions are Hyprland's (cursorpos, the window's
"at"), so nothing depends on what the page knows about the screen.
"""
import json
import os
import socket
import struct
import sys
import threading
import time


def hypr_socket_path():
    sig = os.environ.get("HYPRLAND_INSTANCE_SIGNATURE")
    run = os.environ.get("XDG_RUNTIME_DIR", f"/run/user/{os.getuid()}")
    if not sig:  # Chrome started outside the session's environment: the newest instance
        base = os.path.join(run, "hypr")
        dirs = sorted(
            (d for d in os.listdir(base) if os.path.exists(os.path.join(base, d, ".socket.sock"))),
            key=lambda d: os.path.getmtime(os.path.join(base, d)),
        )
        sig = dirs[-1] if dirs else ""
    return os.path.join(run, "hypr", sig, ".socket.sock")


SOCK = hypr_socket_path()


def hypr(cmd):
    with socket.socket(socket.AF_UNIX, socket.SOCK_STREAM) as s:
        s.connect(SOCK)
        s.sendall(cmd.encode())
        out = b""
        while chunk := s.recv(65536):
            out += chunk
    return out.decode(errors="replace")


def read_message():
    raw = sys.stdin.buffer.read(4)
    if len(raw) < 4:
        return None
    (length,) = struct.unpack("<I", raw)
    return json.loads(sys.stdin.buffer.read(length))


def send(msg):
    data = json.dumps(msg).encode()
    sys.stdout.buffer.write(struct.pack("<I", len(data)) + data)
    sys.stdout.buffer.flush()


# Chrome passes the calling extension's origin: chrome-extension://<id>/
EXT_ID = next((a.split("//")[1].strip("/") for a in sys.argv[1:] if a.startswith("chrome-extension://")), "")


def find_window():
    clients = json.loads(hypr("j/clients"))
    mine = [c for c in clients if c.get("class", "").startswith(f"chrome-{EXT_ID}-")]
    floating = [c for c in mine if c.get("title", "").startswith("Floating player")]
    return (floating or mine or [None])[0]


dragging = threading.Event()


def follow():
    win = find_window()
    if not win:
        return send({"ok": False, "error": "window not found"})
    if not win.get("floating"):
        return send({"ok": False, "error": "window isn't floating"})
    start = json.loads(hypr("j/cursorpos"))
    wx, wy = win["at"]
    target = f"address:{win['address']}"
    last = None
    deadline = time.time() + 60  # a lost "end" can't leave it stuck to the cursor
    while dragging.is_set() and time.time() < deadline:
        cur = json.loads(hypr("j/cursorpos"))
        pos = (wx + cur["x"] - start["x"], wy + cur["y"] - start["y"])
        if pos != last:
            last = pos
            hypr(f'eval hl.dispatch(hl.dsp.window.move({{ x = {pos[0]}, y = {pos[1]}, window = "{target}" }}))')
        time.sleep(1 / 120)
    dragging.clear()


def main():
    if not os.path.exists(SOCK):
        send({"ok": False, "error": "Hyprland isn't running"})
        return
    send({"ok": True, "hello": True})
    while (msg := read_message()) is not None:
        cmd = msg.get("cmd")
        if cmd == "start" and not dragging.is_set():
            dragging.set()
            threading.Thread(target=follow, daemon=True).start()
        elif cmd == "end":
            dragging.clear()
    dragging.clear()


if __name__ == "__main__":
    main()
