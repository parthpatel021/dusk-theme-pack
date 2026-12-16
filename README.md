# Dusk Theme Pack

Set separate dark themes for Google Slides, Docs, and Sheets.

[Download the Chrome extension](https://raw.githubusercontent.com/parthpatel021/dusk-theme-pack/v1.3.0/preview/Dusk-Theme-Pack.zip) · [Local demo](#local-demo) · [Release notes](CHANGELOG.md) · [![Extension checks](https://github.com/parthpatel021/dusk-theme-pack/actions/workflows/check.yml/badge.svg?branch=main)](https://github.com/parthpatel021/dusk-theme-pack/actions/workflows/check.yml)

![Local Sheets simulation switching between Off, Legacy, Chrome Dark and Complete Dark](docs/demo.gif)

## Install in desktop Chrome

Extract the download to a permanent location. Alternatively, get the source with one command.

```sh
git clone https://github.com/parthpatel021/dusk-theme-pack.git
```

1. Open `chrome://extensions` and enable **Developer mode**.
2. Choose **Load unpacked** and select the `Dusk-Theme-Pack` folder containing `manifest.json`. In a clone, this folder is inside `dusk-theme-pack`.
3. Refresh open editors. Open Dusk Theme Pack from the Extensions menu and select a theme for each app.

To update, replace the files in the same folder, click **Reload** on the extension card and refresh your editors.

## Choose a theme

| Theme | What changes |
| --- | --- |
| Legacy | Charcoal controls and pale blue highlights preserve the original canvas colors. Default for Slides. |
| Chrome Dark | A near-black canvas with graphite toolbars and brighter text. Default for Docs and Sheets. Existing Grey selections switch automatically. |
| Complete Dark | White backgrounds turn black for maximum contrast. |

Use the switch to disable a theme for one app and restore it later. Chrome Dark and Complete Dark can shift graphic colors and lighten already-dark content. Choose Legacy or turn Dusk off for color-sensitive work. Google layout changes may leave some Legacy controls light.

## Privacy and presenting

Dusk applies screen styles locally. It leaves saved files unchanged. The extension uses `activeTab` to select the current editor when you open the popup and `storage` to remember preferences in your Chrome profile. It has no analytics or external service.

Separate presentation, preview and embed URLs are excluded. Screen captures include the theme. Turn Dusk off before sharing a slideshow inside an editor tab.

## Local demo

From a clone, run the following command and open [localhost:3000](http://localhost:3000). Stop the server with Ctrl+C.

```sh
python3 -m http.server 3000 --bind 127.0.0.1 --directory preview
```

The demo uses fictional data and the extension stylesheet in a simulated spreadsheet. Edits reset on refresh. It runs without a Google account or extension installation.

[Contributing](CONTRIBUTING.md) · [MIT license](LICENSE)
