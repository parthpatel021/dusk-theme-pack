# Contributing to Dusk Theme Pack

Fork the repository and clone your fork. Create a branch for one change.

```sh
git clone https://github.com/YOUR-USERNAME/dusk-theme-pack.git
cd dusk-theme-pack
git switch -c improve-theme
```

Edit the extension in `Dusk-Theme-Pack/`. Use Python 3 and Node.js to rebuild the preview assets and run the same syntax and package checks as CI.

```sh
python3 package.py
python3 package.py --check
```

Follow the [installation guide](README.md#install-in-desktop-chrome) to try the unpacked extension. Switch between all three themes and Off. Check that refreshing keeps the setting, other apps keep their own setting, and Legacy preserves canvas colors. The [local demo](README.md#local-demo) helps with quick visual comparisons.

Commit the updated preview assets with your changes. Push your branch and open a pull request against main. Describe the affected editor, the steps you checked and any limitations. Use fictional content for screenshots and remove account details and private links.
