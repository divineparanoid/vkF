# vkF

vkF is an experimental browser extension for blocking separately loaded audio ads between tracks in the VK web player. It runs on Firefox 140+ and Chrome 111+ on `vk.com`, `vk.ru`, and their subdomains.

## Firefox installation

1. Download the Mozilla-signed `.xpi` from [GitHub Releases](https://github.com/divineparanoid/vkF/releases).
2. In Firefox, open `about:addons` and click the gear icon.
3. Choose **Install Add-on From File…**, select the `.xpi`, and confirm installation.
4. Reload your VK tab and start a playlist.

For local development, open `about:debugging#/runtime/this-firefox`, click **Load Temporary Add-on**, and select the Firefox ZIP or `extension/manifest.json`. Firefox removes temporary add-ons when it restarts.

## Chrome installation

1. Extract the Chrome ZIP to a folder.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`.
4. Reload your VK tab and start a playlist.

## Testing

The extension still needs to be tested on a VK account that receives audio ads. Play several tracks with the extension enabled, then remove it, reload the VK tab, and repeat. Check whether ads play between tracks and whether the queue advances normally.

## Build

Run `python3 build.py` from the project root. The script writes both browser ZIPs to the project root.

The initial rules were informed by the [VToasters filter list](https://github.com/vtosters/adblock/blob/main/adblock.txt) and the [player configuration in adscript](https://github.com/vtosters/adblock/blob/main/adscript.js).

## License

Released under the [MIT License](LICENSE).
