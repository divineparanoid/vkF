import json
from pathlib import Path
from zipfile import ZIP_DEFLATED, ZipFile


def main():
    root = Path(__file__).resolve().parent
    source = root / "extension"
    firefox_manifest = json.loads((source / "manifest.json").read_text())
    chrome_manifest = firefox_manifest.copy()
    del chrome_manifest["browser_specific_settings"]
    chrome_manifest["minimum_chrome_version"] = "111"

    for browser, manifest in (("firefox", firefox_manifest), ("chrome", chrome_manifest)):
        output = root / f"vkF-{browser}-{manifest['version']}.zip"
        with ZipFile(output, "w", compression=ZIP_DEFLATED) as archive:
            archive.writestr("manifest.json", json.dumps(manifest, indent=2) + "\n")
            archive.write(source / "audio-ads.js", "audio-ads.js")
            archive.write(source / "rules.json", "rules.json")
            archive.write(root / "LICENSE", "LICENSE")
        print(output)


if __name__ == "__main__":
    main()
