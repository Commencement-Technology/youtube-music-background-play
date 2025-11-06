> Please use the UserScript version.
> https://github.com/rxliuli/userscripts/blob/master/packages/youtube-music-background-play/README.md

# YouTube Music Background Play

A browser extension that prevents YouTube Music from pausing playback when running in background tabs.

## What it does

This extension intercepts browser APIs that YouTube uses to detect if you're actively watching, allowing music to continue playing when you switch to other tabs.

## Installation

1. Download extension from https://github.com/rxliuli/youtube-music-background-play/releases
2. Open your browser's extension management page
3. Enable "Developer mode"
4. Click "Load unpacked" and select the extension folder

## Limitations

- **Unstable**: YouTube may update their detection methods at any time, causing this extension to stop working
- **Computer sleep**: Playback will still pause when your computer goes to sleep or hibernates
- **iOS Safari**: This extension does not work on iOS Safari due to platform-specific restrictions
- **Updates**: May break when YouTube updates their site

## How it works

The extension overrides the following browser APIs:

- `document.hidden` - always returns `false`
- `document.visibilityState` - always returns `'visible'`
- `document.hasFocus()` - always returns `true`
- Blocks visibility change and focus events

## Disclaimer

This extension is for personal use. Use at your own risk.
