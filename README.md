<p align="center">
  <img src="assets/readme/hero.webp" alt="Stillwatch: YouTube, without the noise. No ads, no Shorts, a background player, YouTube Music, watch-time stats and sponsor skipping." width="100%">
</p>

<p align="center">
  <img alt="Manifest V3" src="https://img.shields.io/badge/Manifest-V3-27272a?style=for-the-badge">
  <img alt="Chromium browsers" src="https://img.shields.io/badge/Chromium-supported-27272a?style=for-the-badge&logo=googlechrome&logoColor=white">
  <img alt="No telemetry" src="https://img.shields.io/badge/telemetry-none-27272a?style=for-the-badge">
  <img alt="Version 1.1.0" src="https://img.shields.io/badge/version-1.1.0-27272a?style=for-the-badge">
</p>

<p align="center">
  <a href="#popup"><b>Popup</b></a> &nbsp;•&nbsp;
  <a href="#features"><b>Features</b></a> &nbsp;•&nbsp;
  <a href="#install"><b>Install</b></a> &nbsp;•&nbsp;
  <a href="#shortcuts"><b>Shortcuts</b></a> &nbsp;•&nbsp;
  <a href="#sync"><b>Sync</b></a> &nbsp;•&nbsp;
  <a href="#privacy"><b>Privacy</b></a> &nbsp;•&nbsp;
  <a href="#development"><b>Development</b></a>
</p>

<br>

<a id="popup"></a>

## 🎛️ The popup

Everything lives in the toolbar popup: YouTube, Music, your playlists and your stats, without opening a tab.

<table>
<tr>
<td width="33%" align="center" valign="top"><img src="assets/screenshots/popup/player.webp" alt="The background player, playing MrBeast" width="100%"><br><sub>Player: keeps playing after the popup closes</sub></td>
<td width="33%" align="center" valign="top"><img src="assets/screenshots/popup/search.webp" alt="Search results for MrBeast" width="100%"><br><sub>Search YouTube</sub></td>
<td width="33%" align="center" valign="top"><img src="assets/screenshots/popup/music.webp" alt="YouTube Music results for The Weeknd" width="100%"><br><sub>YouTube Music</sub></td>
</tr>
<tr>
<td width="33%" align="center" valign="top"><img src="assets/screenshots/popup/playlist.webp" alt="A local playlist of MrBeast videos" width="100%"><br><sub>Your own playlists</sub></td>
<td width="33%" align="center" valign="top"><img src="assets/screenshots/popup/mini.webp" alt="The mini player over the playlists list" width="100%"><br><sub>Mini player on every screen</sub></td>
<td width="33%" align="center" valign="top"><img src="assets/screenshots/popup/menu.webp" alt="The popup's menu of views with their shortcuts" width="100%"><br><sub>Every view, one key away</sub></td>
</tr>
<tr>
<td width="33%" align="center" valign="top"><img src="assets/screenshots/popup/history.webp" alt="Today's watch history in the popup" width="100%"><br><sub>Watch history</sub></td>
<td width="33%" align="center" valign="top"><img src="assets/screenshots/popup/analytics.webp" alt="30 days of analytics: trends and distribution" width="100%"><br><sub>Analytics</sub></td>
<td width="33%" align="center" valign="top"><img src="assets/screenshots/popup/channels.webp" alt="Watch time by channel" width="100%"><br><sub>Time per channel</sub></td>
</tr>
<tr>
<td width="33%" align="center" valign="top"><img src="assets/screenshots/popup/settings.webp" alt="Feature switches: Shorts blocker, ad blocker and more" width="100%"><br><sub>Settings</sub></td>
<td width="33%" align="center" valign="top"><img src="assets/screenshots/popup/backup.webp" alt="Backup and restore options" width="100%"><br><sub>Backup & restore</sub></td>
<td width="33%" align="center" valign="top"><img src="assets/screenshots/popup/hotkeys.webp" alt="Remappable keyboard shortcuts" width="100%"><br><sub>Remappable hotkeys</sub></td>
</tr>
</table>

<a id="features"></a>

<p align="center">
  <img src="assets/readme/features.webp" alt="Features: background player, YouTube Music, no ads, no Shorts, watch-time stats, sponsor skipping, resume, focus mode, GitHub sync, private by default" width="100%">
</p>

<details>
<summary><b>The full feature list</b></summary>

<table>
<tr>
<td width="50%" valign="top">

### 🧹 Watch without the noise

- **Ad blocker.** Video ads are stripped from the player data before they can play, and ad slots vanish from feeds, search and the watch page.
- **Shorts blocker.** Shorts disappear from Home, Subscriptions and the sidebar. A `/shorts/` link shows a block screen instead.
- **Focus mode.** Nothing but the player: no masthead, comments or suggestions, and no flicker on reload.
- **Extras:** hide suggestions, dim the page, and get the dislike count back.

</td>
<td width="50%" valign="top">

### 🎧 Keep listening

- **Background player** in the toolbar popup. It plays on after you close the popup, with or without a YouTube tab.
- **YouTube Music:** search, albums, playlists, and a radio from any song.
- **Home, Search, Subscriptions and Playlists** in the popup, plus a mini player.
- **Audio only**, a **sleep timer**, and global play / pause keys.

</td>
</tr>
<tr>
<td width="50%" valign="top">

### ⏯️ Smarter playback

- **Resume** every video where you left off, with a *Start over* button.
- **Jump to most replayed**, using YouTube's own replay graph.
- **Skip sponsors** and self-promotion with [SponsorBlock](https://sponsor.ajay.app), with *Undo*.
- **Default quality and speed**, optionally per channel, and a **floating video** when you switch tabs.

</td>
<td width="50%" valign="top">

### 📊 Know your habits

- **Watch-time tracking** that counts real clock time, even with ten tabs open.
- **Analytics:** 7-day trends, weekly distribution, a heatmap and a per-channel breakdown.
- **History** with infinite scroll, a date navigator and one-click resume.
- **Break reminders:** a live countdown, then a pause with a quote and a nudge back to work.

</td>
</tr>
</table>

</details>

## 🧭 On YouTube

The same views open in a sidebar on any YouTube page (<kbd>Alt</kbd> <kbd>S</kbd>).

<p align="center">
  <img src="assets/screenshots/panels.png" alt="Stillwatch's sidebar on YouTube: today's watch history, 30 days of analytics, and watch time by channel" width="100%">
</p>

<br>

### 🔐 Your data, your way

Everything is kept in your browser's IndexedDB, with no storage quota and no account. You choose how long to keep it (7 days to unlimited). Take **automatic backups**, **export / import** JSON, or **sync** between browsers through a private GitHub repo you own. YouTube playlists and mixes can be saved into Stillwatch with one click.

<br>

<a id="install"></a>

## 📦 Install

```bash
git clone https://github.com/sami999khan999/stillwatch.git
```

<table>
<tr>
<td width="33%" valign="top"><b>① Get the code</b><br><br>Clone the repo as above, or download the ZIP and unzip it.</td>
<td width="33%" valign="top"><b>② Turn on Developer mode</b><br><br>Open <code>chrome://extensions</code> and switch on <b>Developer mode</b> in the top-right corner.</td>
<td width="33%" valign="top"><b>③ Load unpacked</b><br><br>Click <b>Load unpacked</b>, pick the <b><code>release/</code></b> folder, then pin Stillwatch to the toolbar.</td>
</tr>
</table>

`release/` is committed, so there's nothing to build. Stillwatch works in Chrome, Edge, Brave, Vivaldi and other Chromium browsers.

> [!NOTE]
> **Coming from YouTube Time Tracker?** This is the same extension with a new name. Your history, playlists, settings and backups carry over unchanged.

<br>

<a id="shortcuts"></a>

## ⌨️ Keyboard shortcuts

<table>
<tr>
<td width="50%" valign="top">

**On YouTube**

<table width="100%">
<tr><td nowrap><kbd>Alt</kbd> <kbd>S</kbd></td><td>Stillwatch sidebar</td></tr>
<tr><td nowrap><kbd>Alt</kbd> <kbd>Z</kbd></td><td>Focus mode</td></tr>
<tr><td nowrap><kbd>Alt</kbd> <kbd>B</kbd></td><td>Shorts blocker</td></tr>
<tr><td nowrap><kbd>Alt</kbd> <kbd>H</kbd></td><td>Hide suggestions</td></tr>
<tr><td nowrap><kbd>Alt</kbd> <kbd>D</kbd></td><td>Dislike count</td></tr>
<tr><td nowrap><kbd>Alt</kbd> <kbd>F</kbd></td><td>Floating video ¹</td></tr>
<tr><td nowrap><kbd>Alt</kbd> <kbd>U</kbd></td><td>Dim the page</td></tr>
<tr><td nowrap><kbd>Alt</kbd> <kbd>=</kbd> / <kbd>-</kbd></td><td>Brighter / darker</td></tr>
<tr><td nowrap><kbd>Alt</kbd> <kbd>I</kbd></td><td>Back up now</td></tr>
<tr><td nowrap><kbd>Esc</kbd></td><td>Close a dialog</td></tr>
</table>

</td>
<td width="50%" valign="top">

**Views**

<table width="100%">
<tr><td nowrap><kbd>Alt</kbd> <kbd>Q</kbd></td><td>Watch history</td></tr>
<tr><td nowrap><kbd>Alt</kbd> <kbd>W</kbd></td><td>Analytics</td></tr>
<tr><td nowrap><kbd>Alt</kbd> <kbd>E</kbd></td><td>Channels</td></tr>
<tr><td nowrap><kbd>Alt</kbd> <kbd>R</kbd></td><td>Backup & sync</td></tr>
<tr><td nowrap><kbd>Alt</kbd> <kbd>T</kbd></td><td>Settings</td></tr>
<tr><td nowrap><kbd>Alt</kbd> <kbd>Y</kbd></td><td>Hotkeys</td></tr>
</table>

**In the popup**

<table width="100%">
<tr><td nowrap><kbd>Alt</kbd> <kbd>M</kbd></td><td>Menu of every view</td></tr>
<tr><td nowrap><kbd>Alt</kbd> <kbd>G</kbd> / <kbd>K</kbd> / <kbd>J</kbd></td><td>Home / Search / Subscriptions</td></tr>
<tr><td nowrap><kbd>Alt</kbd> <kbd>L</kbd> / <kbd>N</kbd> / <kbd>P</kbd></td><td>Playlists / Music / Player</td></tr>
<tr><td nowrap><kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>9</kbd></td><td>Play / pause, from anywhere</td></tr>
</table>

</td>
</tr>
</table>

<sub>¹ <kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>F</kbd> on Linux. It also works for the background player. Next and previous for the background player have no default key: set them in <code>chrome://extensions/shortcuts</code>. To remap any key, click it in <b>Settings → Hotkeys</b> and press the new combo.</sub>

<br>

<a id="sync"></a>

## 🔄 Sync across browsers

1. Create a **private** repo on GitHub (it can be empty), for example `your-name/youtube-data`.
2. Open **Backup & Restore → GitHub Sync** and click **Sign in with GitHub**. Enter the code it shows at github.com/login/device and approve.
3. Check the repo field, give this browser a name, and click **Test**.
4. Do the same on your other browsers with the same repo.

> [!TIP]
> Each browser uploads only the time it recorded itself, so combined totals are never counted twice. Deleting a video or clearing history carries over everywhere, and settings and playlists follow the most recent change.

Sync runs when the browser starts and then on your chosen interval (every 15 minutes by default). **Sync now** syncs straight away, and **Back up now** only uploads. Everything lives in one file, `ytt-sync.json`, and the repo's commit history keeps its earlier versions.

<details>
<summary><b>Using your own GitHub App</b> (for your own build)</summary>
<br>

Sign-in uses a GitHub App that can only read and write the contents of the repos you install it on. To register your own at <https://github.com/settings/apps/new>:

- tick **Enable Device Flow**
- untick **Webhook → Active**
- untick **Expire user authorization tokens**
- set **Repository permissions → Contents** to **Read and write**

Install it on the sync repo only, then put its Client ID and slug in `GH_APP` in `src/sync/github-sync.js`.

</details>

<br>

<a id="privacy"></a>

## 🔒 Privacy

<table width="100%">
<tr><td nowrap>🏠 <b>Local first</b></td><td>History, backups and settings stay on your device. The one exception is GitHub Sync, if you turn it on, which sends them only to the repo you choose.</td></tr>
<tr><td nowrap>🚫 <b>No telemetry</b></td><td>No analytics and no third-party tracking of any kind.</td></tr>
<tr><td nowrap>🔑 <b>Token stays put</b></td><td>Your GitHub token is stored only in this browser. Web pages never see it, and it is never included in backups.</td></tr>
<tr><td nowrap>🕶️ <b>Private lookups</b></td><td>SponsorBlock is asked with only the first 4 characters of the video ID's hash, so it never learns what you watch. Quotes are fetched anonymously.</td></tr>
<tr><td nowrap>♿ <b>Accessible</b></td><td>ARIA roles, focus trapping and full keyboard navigation throughout.</td></tr>
</table>

<br>

<a id="development"></a>

## 🛠 Development

```bash
node build.js                 # bundle src/ into release/
node tools/generate-icons.js  # icons/*.svg → PNGs (needs rsvg-convert)
```

After a build, reload the extension in `chrome://extensions`. `build.js` concatenates the feature folders into a few Manifest V3 bundles and warns about any source file over 300 lines.

<details>
<summary><b>Project layout</b></summary>
<br>

| Folder | What's inside |
| :-- | :-- |
| `src/shared/` | State, theme tokens, IndexedDB, YouTube data helpers |
| `src/ad-blocker/` | Player-data pruning (page world) and ad-slot hiding |
| `src/shorts-blocker/` | Feed cleanup and `/shorts/` interception |
| `src/stats-tracker/` | Tracking engine, sidebar, history and analytics |
| `src/playback/` | Resume, most replayed, SponsorBlock, quality, speed, audio only |
| `src/remote-player/`, `src/offscreen/` | The background player that outlives the popup |
| `src/popup/` | Toolbar popup: Home, Search, Subscriptions, Playlists, Music, Player |
| `src/playlists/` | Local playlists and the save buttons on YouTube pages |
| `src/sync/` | GitHub sync |
| `src/break-reminder/` | Session timer and break screen |
| `icons/` | `icon.svg` (48 and 128) and `icon-small.svg` (16 and 32) masters |
| `docs/readme/` | The README images as HTML + CSS (`node tools/render-readme.js`) |
| `assets/` | Rendered README images and screenshots |

</details>

<br>

<p align="center">
  <img src="icons/icon.svg" width="56" alt=""><br>
  <b>Stillwatch</b><br>
  <sub>An independent project, not affiliated with or endorsed by YouTube or Google.</sub>
</p>
