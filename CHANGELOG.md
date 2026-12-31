# Changelog

Every version of the Xbox Cloud Gaming add-on for Batocera and HippOS. The installer always gets the newest one from the main branch (see [Install](README.md#install)).

## 1.3.14

- **Send to the developer takes tests too.** It asks what it is about: something is wrong, I tested this and it works, or I tested this and it's not right. A test's title starts with "Test (works)" or "Test (not right)".

## 1.3.13

- Settings → Help and maintenance → Send to the developer sends the app's logs (with sign-in details, gamertags, emails, IPs and profile names hidden) straight to the developer as a GitHub issue. No GitHub account needed. You see exactly what is sent first. With a child's or teen's profile set up, it asks for the adult PIN first. At most five a day from one machine.
- "Save logs for help" is gone: Send to the developer replaces it.
- The uninstall screen (1.3.11) now works with a controller; before, only a keyboard could use it.
- The uninstall and game list texts added in 1.3.11 and 1.3.12 are translated into every language the app offers.

## 1.3.12

- Settings > EmulationStation game list has two new switches: Show "Xbox Cloud Gaming" and Show "Xbox Cloud Gaming Settings". Both are on by default, as before. Turned off, that entry leaves the game list, and updates and reinstalls keep the choice. "Xbox Cloud Gaming" stays while no games are listed, because EmulationStation hides a system with nothing in it.
- With the game list Off, the Settings entry now stays in the list too.
- New texts in English only for now.

## 1.3.11

- The F1 > Applications uninstaller is gone, to cut clutter: F1 now has just Xbox Cloud Gaming and Xbox Cloud Gaming Settings. Uninstalling moved into the app: Settings > Help and maintenance > Uninstall Xbox Cloud Gaming. It asks what to keep (everything, the settings only, or nothing), asks for the adult PIN first when a child's or teen's profile is set up, then closes the app and removes it.
- Installed from BUA, uninstalling stays with BUA's Uninstall, and the Settings row isn't shown.

## 1.3.10

- Installed from BUA (Batocera Unofficial Add-ons): BUA's Updater updates the app, from this project's published releases. Settings > Updates is hidden then, so there aren't two updaters.

## 1.3.9

- Installed from BUA (Batocera Unofficial Add-ons): F1 > Applications has no Xbox Cloud Gaming Uninstaller, because BUA's own Uninstall removes it. The app's own updates keep it that way; installing by hand from a terminal brings the F1 uninstaller back.

## 1.3.8

- With BUA (Batocera Unofficial Add-ons) installed, the app takes only BUA's printing library (libcups2), not BUA's whole shared-library folder (.dep). That folder also holds older video and Wayland libraries (libva, libwayland-client...), which replaced the system's own inside the app and could break the picture or the hardware video decoding.
- The app's stand-in printing library is installed even when BUA has the real one, so the app still starts if BUA is removed later. When BUA's boot link to libcups goes away, the app checks again.
- The stand-in's source file moved out of the top of the app's lib folder. BUA's link service links every file at the top of an add-on's lib folder into /usr/lib at boot, so it was putting a link to it there.

## 1.3.7

- Small screens: an app screen that still doesn't fit after scaling (the welcome screen at 640x480 ran off the top and bottom) is made smaller again until all of it shows. Checked at 640x480 (R36S): welcome screen, Settings, "Who's playing?", the PIN pad and the prompts all fit.
- The on-screen keyboard is never taller than the screen; on a very short one it scrolls.

## 1.3.6

- **Small screens** (handhelds such as the R36S at 640x480): the welcome screen, Settings, "Who's playing?", the PIN pad and the other app screens are scaled down to fit instead of running off the edges, and the Xbox pages are zoomed out a little (to 67% at most, so the text stays readable). Screens of 1000x720 and up are unchanged. `"small_screen_zoom": false` in config.json turns it off.

## 1.3.5

- Same code as 1.3.4 (a re-published release).

## 1.3.4

- **Xbox Cloud Gaming Settings** is in the Xbox Cloud Gaming game list, right under " Xbox Cloud Gaming" (Batocera and HippOS), with the settings icon. It opens just the Settings screen, like the F1 shortcut, and closing it brings you back to the list. Both entries stay at the top when the cloud games are listed too.
- With that second entry the xcloud system has two entries, so Launch Single Game no longer opens the app straight from the carousel: you get the list and pick the app or its Settings.

## 1.3.3

- HippOS: a theme added to /userdata/themes after the install gets the carousel art the next time EmulationStation starts, from a small start script in /userdata/system/configs/emulationstation/scripts/start. It only touches /userdata/themes and only adds files that are missing.

## 1.3.2

- MIT license.
- `XCLOUD_TAG=v1.3.2` installs a fixed, tagged version instead of main, and Settings > Updates then follows that tag (for a distribution that wants to pin one).
- The HippOS content downloader isn't mentioned any more: it has no entry for Xbox Cloud Gaming yet.
- An Electron already on the system (v30 or newer, a plain install) is used instead of downloading one, on Batocera and HippOS. Updates leave it to whoever installed it.
- The stand-in printing library (libcups2) is only installed when the system, or BUA, doesn't have the real one.
- HippOS: nothing is put in its system area any more. The logo that was copied into HippOS's built-in theme with sudo, and the start script that put it back, are gone: HippOS's own themes carry the art.

## 1.3.1

- HippOS: installed as root (over SSH, say), the app's files are handed to HippOS's own user, who runs EmulationStation, so the app can save its settings, profiles, sign-ins and logs. Installed that way before? Run the installer once more to fix it.

## 1.3.0

- No more zips: install.sh downloads the newest version straight from the main branch, installs it and tidies up.
- Settings > Updates checks the main branch too, so the app is always as new as the project.
- README.txt is copied next to the app (/userdata/system/add-ons/xcloud/README.txt).

## 1.2.9

- Settings > Controller > Each controller: a stick dead zone, its own vibration strength, and A/B and X/Y swapped, for each controller.
- Settings per game (was Picture settings per game) also keeps the game volume boost and controller vibration for each game.
- Quick settings has a Controller vibration row.

## 1.2.8

- Each profile keeps all of its own settings. Before, with profiles set up, most settings added since 1.2.5 went back to their old values the next time the app opened.
- Settings: LB / RB jump between sections, and Y twice resets the one you're in.
- Low-power settings in Settings > General, offered once on ARM devices.
- Back up settings and Restore settings (Help and maintenance).
- Safe mode: hold LB + RB while the app opens (see Troubleshooting).
- A short "What's new" card the first time the app opens after an update.
- Quick settings: "Take" and "Save" instead of "Press A" on the screenshot and instant replay rows.
- Clearer help for Region and Region unlock.

## 1.2.7

- Split screen: 2 to 4 players on one screen, each with their own Xbox sign-in, controller and selection colour (Settings > Controller; off by default).
- 4K upscaling: choose its size (screen, 1080p, 1440p, 4K) and sharpness, in Settings and in quick settings during a game.
- Video clean-up and Keep stream quality steady.
- Picture settings per game.
- Stream stats: graphs of the last 60 seconds; on or off in quick settings too.
- Split screen: "Press A to join" for players 2-4, each picking a profile or playing as a guest; guests are forgotten when the app closes unless Remember split-screen players is on.
- Instant replay (save the last 30 seconds from quick settings), Stay connected, Reconnect automatically, a Connection check and the Controller battery in Settings.
- Games started from the dashboard count in EmulationStation's list (play count, last played, play time), like the ones it starts itself.
- 3D game boxes: smaller keyboard/mouse and touch badges and age-rating tile (the boxes are redrawn at the next list update).

## 1.2.6

- Quick settings in a game: hold LB + RB + View for a second (F9 on a keyboard) for the sound and picture settings over the game, and a screenshot button (PrintScreen on a keyboard). A hint shows how to open it the first few times a game starts.
- 4K upscaling (64-bit PCs), Skip Xbox splash video, Turn off post-game feedback, Reduce animations and Turn off analytics. Settings has a new Xbox dashboard section for the options about the Xbox site.
- New in Settings: Game volume boost (up to 600%), Region unlock without a VPN, Disable social features, Prefer IPv6 server, Microphone on game launch, Wait time on game pages and an on-screen touch controller (see Settings).

## 1.2.5

- install.sh works on its own: with nothing else next to it, it downloads the newest release from GitHub into /userdata/Xbox Cloud Gaming and installs that (see Install and update). With the zip it works as before.
- On HippOS the installer asks nothing, so HippOS's content downloader can run it: Launch Single Game is left off and a newer release, if any, is installed.
- From BUA (Batocera Unofficial Add-ons), the installer's and the uninstaller's questions appear on BUA's own screen (yes / no and menus). BUA can't take typed answers, so when a child's profile needs the PIN, the uninstaller says to use F1 > Applications > Xbox Cloud Gaming Uninstaller instead.
- Holding View on a game to open its whole row finds the row's title by where it sits on screen (just above the row), so it works with how the Xbox dashboard is built now. A hint at the bottom shows it the first few times you move onto a row with the controller.
- The game list's progress bar is in the bottom-left corner of the dashboard (it was top right).
- When run straight from GitHub (curl ... | bash), install.sh always downloads the newest release, whatever folder it's started from.

## 1.2.4

- More detail in xcloud-app.log for finding a row's title (an outline of the page around the game) and the Library's games (where the page keeps their IDs).

## 1.2.3

- Holding View on a game finds that game's own row title (the row's section on the Xbox page), not another one such as Genres.
- xcloud-app.log notes where the Library page gets its games from, for the coming "Games I own" choice.

## 1.2.2

- EmulationStation game list: new choice "Free with ads", the games anyone can play free with ads, no Game Pass needed (Microsoft's "Stream for free with ads" list). All cloud games includes them too.
- Hold View for a second on a game on the dashboard to open its whole row (the same as clicking the row's title, which the controller can't reach).
- xcloud-app.log notes the Library page's address and games, for the coming "Games I own" choice.

## 1.2.1

- xcloud-app.log names each Game Pass list the Xbox site loads ("catalog list: <id> | <name> | <n> games"), to find Microsoft's free-to-play and play-with-ads lists for the game list.

## 1.2.0

- New stream options in Settings, saved for each profile: Stream resolution (up to 1440p, with the internet speed each needs), Sharpening, Clarity boost, Contrast / Colour saturation / Brightness sliders, Stream stats and Controller vibration strength. They're logged in xcloud-app.log when saved and when a game starts.
- EmulationStation game list "All cloud games" (about 500 games) no longer stops when the app is closed before it's done: the games are listed first, their pictures follow, and it finishes in the background, then has EmulationStation reload its games. Progress is in xcloud-app.log. A bar shows how far it has got, as a percentage.
- Keyboard-and-mouse and touch badges on the covers of the games that support them, from Microsoft's own lists.
- 3D game boxes are drawn for every game again on systems whose picture library can't read Microsoft's covers ("broken data stream" in the log): those covers are converted with ffmpeg first.
- A cover with a banner across its top (XBOX, XBOX 360, XBOX ONE, "Digital version", "Game Preview", a black REMASTERED strip) is shifted down on its 3D box so the banner isn't cut in half. Other covers stay centred as before.
- Turning the game list Off now deletes every picture it downloaded (also ones from an update that was cut short) and leaves only Xbox Cloud Gaming itself in the list.
- Launch Single Game is now simply optional: the installer no longer recommends it on either system, and it's off unless you choose it. Installing again keeps your earlier choice.
- The uninstaller ends with "Press Enter to exit the uninstaller", and EmulationStation reloads by itself instead of needing a restart.
- Xbox Cloud Gaming stays at the top of its list on HippOS too: its sort name now starts with a space, like its name.
- The Settings screen is organised into sections: Profile and account, General, Stream, Picture, Controller, EmulationStation, and Help and maintenance.
- On HippOS the language choice reads "Same as HippOS" and follows HippOS's own language setting (hippos.conf).
- GPU acceleration is now in Settings (it was only in config.json), and also turns on hardware decoding of the game's video. The log notes what the engine reports for the graphics chip.

## 1.1.33

- Settings > Updates (was Update engine) shows the app version next to the engine's. One press checks your GitHub Releases for a newer app and Electron for a newer engine, and downloads and applies whatever is newer without asking again. The new version is used the next time the app opens; settings, profiles and sign-ins are kept. Every check, download and failure is logged.

## 1.1.32

- PIN: as soon as a child's or teen's profile is set up, the app asks for the adult PIN right then (while the adult setting it up is there), not later. Until a PIN exists, adding or removing a profile needs one made first, the same as opening an adult's profile.
- This README is shorter and up to date (the version history is in the Releases on GitHub).

## 1.1.30 and earlier

1.1.30 moved the project to GitHub; the installer checks it for a newer version before installing. Earlier changes are in the [Releases](https://github.com/rmach89/xcloud-batocera-hippos/releases).
