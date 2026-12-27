# Banshbon

![Dulal swinging past the bamboo wordmark](assets/share.jpg)

A one-touch Android game. Hold to catch the bamboo, let go to fly, and get home before the dark catches up. Thirty nights in five places in village Bangladesh, and one long night that has no end.

**[See the page and download](https://tanzir71.github.io/banshbon/)**

This repository holds the landing page and the app files. The game's source is not here.

## Files

Both are on the [releases page](https://github.com/tanzir71/banshbon/releases).

| File | For |
|---|---|
| `banshbon-0.3.0.apk` | Playing. Installs on Android 7 or newer |
| `banshbon-0.3.0-unsigned.apk` | Signing with your own key. Android will not install it until it is signed |

Neither comes from Google Play. The first is signed with a test key, so Android will say it does not know the developer. Compare the checksum before you install:

```
c62da0b493e6ba296d43ccc5bf123ba990b7b2491864fa462b2f569e7f4b13c6  banshbon-0.3.0.apk
cf7f3ca4d14e43e78b296cef0e9b79ea7e9eacf3b286a907f780492c50f96c35  banshbon-0.3.0-unsigned.apk
```

```
sha256sum banshbon-0.3.0.apk             # Linux
shasum -a 256 banshbon-0.3.0.apk         # macOS
Get-FileHash banshbon-0.3.0.apk          # Windows PowerShell
```

The game asks only for vibration. It has no internet access, no ads and no accounts, and it keeps your progress on the phone.

## State of the game

Early version. All thirty nights, the five chases, the four gifts, the Long night, and every screen in English and Bangla work. It has been tested far more by a program than by people. [Report a problem](https://github.com/tanzir71/banshbon/issues) with your phone's model.

## Credits

Banshbon by Tanzir Rahman, [tanziro.com](https://tanziro.com). Built with [Godot Engine](https://godotengine.org) (MIT). Dolna and Khagra by Tanzir Rahman and Anek by Ek Type are under the SIL Open Font Licence; the licences are in `assets/`. Dulal's body starts from the [MakeHuman](http://www.makehumancommunity.org) base mesh (CC0).
