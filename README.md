# Dusk Theme Pack for Google Workspace

1. Extract Dusk-Theme-Pack.zip and keep the Dusk-Theme-Pack folder in a permanent location.
2. In desktop Chrome, open `chrome://extensions` and enable Developer mode.
3. Choose **Load unpacked** and select the Dusk-Theme-Pack folder containing manifest.json.
4. Refresh any open editors. Open Dusk Theme Pack from the Extensions menu. Pin it for quicker access.

Dusk Theme Pack opens on the current editor or defaults to Slides. Choose an app and select a theme. The switch disables that app and remembers its previous theme. Preferences are local to this Chrome profile.

- **Legacy** is the Slides default. It uses charcoal panels and pale blue highlights from the [Chromium palette](https://github.com/chromium/chromium/blob/main/ui/gfx/color_palette.h). Slides, document pages and spreadsheet cells retain their original colors. Google layout changes can leave some controls light.
- **Chrome Dark** is the Docs and Sheets default. It pairs a near-black canvas with graphite toolbars, brighter text and pale blue accents. Existing Grey selections switch automatically.
- **Complete Dark** turns white surfaces black. Both full-editor modes change the perceived colors of graphics and may lighten already-dark content. Use Legacy or switch off when checking colors.

Dusk Theme Pack applies screen styles on editor pages. Separate presentation, preview and embed URLs are excluded. For a slideshow inside an editor tab, turn off Dusk Theme Pack before sharing that tab. Screen captures include the theme. Dusk Theme Pack has no external service or analytics. It uses activeTab to identify the app when you open the popup and storage to remember settings.

## From a checkout

Select the Dusk-Theme-Pack directory directly in Chrome's Load unpacked dialog. The packaged extension is also available in preview/Dusk-Theme-Pack.zip.

Run `python -m http.server 3000 --directory preview` and open http://localhost:3000 to try the simulated Sheets editor. To regenerate the ZIP and preview assets from the repository root, run the following commands.

```sh
zip -r preview/Dusk-Theme-Pack.zip Dusk-Theme-Pack README.md
cp Dusk-Theme-Pack/editor.css Dusk-Theme-Pack/48.png preview/
cp preview/Dusk-Theme-Pack.zip Dusk-Theme-Pack.zip
```
