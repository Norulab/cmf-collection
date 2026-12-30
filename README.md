<a href="https://norulab.com/en/watch-faces/#atelier-15"><img src="https://norulab.com/assets/portfolio/norulab-studio.png" width="56" height="56" alt="Norulab"></a>

# Norulab • CMF Watch Pro 2

[简体中文安装指南](README.zh-CN.md) · [Français](README.fr.md) · [Español](README.es.md) · [Català](README.ca.md)

Five free native 466 × 466 watchfaces with an always-on display. Each watchface shows 24-hour time and month-day. The lower row shows the minimal always-on mode. Illustrations are static. Only the time and date change.

![Rendered BIN previews](preview.png)

[Installation guide and downloads](https://norulab.com/en/watch-faces/#atelier-cmf) · [Français](https://norulab.com/fr/cadrans/#atelier-cmf) · [Español](https://norulab.com/es/esferas/#atelier-cmf) · [Català](https://norulab.com/ca/esferes/#atelier-cmf)

## Downloads

* [Quai 08](https://github.com/Norulab/cmf-collection/releases/download/v1.0.0/quai-08.bin) · split station panels
* [Balise](https://github.com/Norulab/cmf-collection/releases/download/v1.0.0/balise.bin) · luminous radar
* [Magnétique](https://github.com/Norulab/cmf-collection/releases/download/v1.0.0/magnetique.bin) · dot matrix
* [Motel 59](https://github.com/Norulab/cmf-collection/releases/download/v1.0.0/motel-59.bin) · neon sign
* [Ligne de fuite](https://github.com/Norulab/cmf-collection/releases/download/v1.0.0/ligne-de-fuite.bin) · sunset drive

Download one file, open it in the [FMC](https://fmc.tools/) watchface editor, check its preview, then follow the editor's watchface transfer instructions for your paired Watch Pro 2. Use the watchface import flow only. These are not firmware updates or Nothing X album images.

Hardware preview. Transfer and display on a physical watch are unverified. These files passed the FMC size and compatibility checks for both watch_pro_2 and watch_3_pro. The target for this edition is the Watch Pro 2. This is independent community software.

More designs · [Rivage on FMC](https://norulab.com/en/watch-faces/#rivage-cmf) · [Album background guide](https://norulab.com/en/watch-faces/crique-azur/#cmf-album)

For a photo background instead, use the [Crique Azur PNG and Nothing X guide](https://norulab.com/en/watch-faces/crique-azur/#cmf-album) for Watch Pro 2. The album dial uses a PNG rather than a BIN.

### FMC Companion on iPhone

In [FMC Companion](https://github.com/fmctools/companion), open **Watch faces** and search for **Norulab** or **Crique Azur**. This route uses the regular FMC catalogue, which differs from the figOS app store. The six Norulab BIN files passed the local WireKit checks for Watch Pro 2 and Watch 3 Pro. This collection targets Watch Pro 2. In-app availability and physical transfer remain unverified.

### Android community gallery

[CMF Watch Client](https://github.com/ArunaK-netizen/cmf_watch_client) is an independent Android app that reads the FMC catalogue for Watch Pro 2. Open **Device → Watch faces → Community** and search for **Norulab** or **Crique Azur**. Check the preview and device before using **Install on watch**. The [Rivage listing](https://fmc.tools/market/jxvi4nmvevsnne5) is public on FMC. In-app availability and transfer still need testing.

## Build and verification

Install Python 3, Pillow, Node and npm. From this source directory:

```sh
export FMC="$(mktemp -d)"
export TOOLS="$(mktemp -d)"
git clone https://github.com/fmctools/fmc.git "$FMC"
git -C "$FMC" checkout f10e02ec1d7cbcb058ebe75307f39c9f208ffe4b
npm install --prefix "$TOOLS" esbuild@0.28.2 @napi-rs/canvas@1.2.1
sh build.sh
```

The Python renderer generates independent reference images at six dates and times, including leap day and New Year's midnight. The Node script builds each file, reopens it, checks a byte-for-byte round trip and compares all 466 × 466 pixels in both modes against the references after RGB565 conversion. Per-face reports are under qa/.

Norulab's artwork and scripts are distributed under the MIT license. The separate [FMC editor](https://github.com/fmctools/fmc/tree/f10e02ec1d7cbcb058ebe75307f39c9f208ffe4b) retains its own AGPL licence and is not bundled. [Norulab watchfaces](https://norulab.com/en/watch-faces/).

## More from Norulab

[Explore the Atelier collection](https://norulab.com/en/watch-faces/#atelier-15) or [ask about a custom design for a round AMOLED display](https://norulab.com/en/watch-faces/#watch-face-licensing).

**Free Garmin editions** · [Quai 08](https://norulab.com/en/watch-faces/garmin-collection/quai-08/) · [Balise](https://norulab.com/en/watch-faces/garmin-collection/balise/) · [Magnétique](https://norulab.com/garmin-watch-faces/magnetique/) · [Motel 59](https://norulab.com/garmin-watch-faces/motel-59/) · [Ligne de fuite](https://norulab.com/garmin-watch-faces/ligne-de-fuite/)

[Compare ten paid Garmin designs and see prices for France and Spain](https://norulab.com/en/watch-faces/#atelier-garmin) · [Check compatibility by watch model](https://norulab.com/en/watch-faces/garmin-collection/#finder)

**Wear OS 4+** · [Papier, a separate paid watch face](https://norulab.com/en/watch-faces/papier-wear-os/) · [Explore the Wear OS collection](https://norulab.com/en/watch-faces/wear-os/)
