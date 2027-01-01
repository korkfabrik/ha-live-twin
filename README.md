<img src="bilder/symbol.png" width="96" height="96" alt="">

# HA Live Twin

**Dein Haus in 3D als Karte für Home Assistant.** Du bringst dein eigenes Modell mit (GLB, etwa aus Blender). Die Karte verbindet es mit deinen Geräten.

**[Anleitung](ANLEITUNG.md)** · [Beispiel-YAML](beispiel/karte.yaml) · [Integration für geschützte Modelle](https://github.com/korkfabrik/ha-live-twin-core)

![Erdgeschoss von oben, zwei Lampen leuchten in ihren Räumen](bilder/licht.png)

| | |
|:---:|:---:|
| ![Haus im Schnee](bilder/wetter.png)<br>**Wetter** mit Regen, Schnee und Vorhersage | ![Wärmekarte im Erdgeschoss](bilder/waerme.png)<br>**Wärmekarte** aus deinen Fühlern |
| ![Stromleitungen am Haus](bilder/strom.png)<br>**Strom** zwischen Dach, Akku, Netz und Haus | ![Ruheansicht mit Uhr](bilder/ruhe.png)<br>**Ruheansicht** fürs Wandtablet |

## Was die Karte kann

| | |
|---|---|
| 💡 [Lampen](ANLEITUNG.md#3-lampen-und-schalter) | Im Modell antippen und schalten. Das Licht fällt auf Wände und Böden, mit Schatten |
| 🏠 [Räume](ANLEITUNG.md#5-räume-und-wärmekarte) | Raum antippen: Lichter, Helligkeit, Rollläden und Geräte. Dazu die Wärmekarte |
| ☀️ [Sonne](ANLEITUNG.md#13-aussehen-und-alte-tablets) | Echter Sonnenstand mit Schatten, der ganze Tag im Zeitraffer. Wetter und Jahreszeit zum Ausprobieren |
| 🌧️ [Wetter](ANLEITUNG.md#11-wetter) | Regen, Schnee, Nebel und Gewitter am Haus, deine Wetterstation geht vor |
| ⚡ [Strom](ANLEITUNG.md#9-strom) | Woher er kommt, wohin er geht und was gerade am meisten braucht |
| 🚨 [Alarm](ANLEITUNG.md#8-rauch-kohlenmonoxid-wasser) | Rauch, Kohlenmonoxid und Wasser direkt am Einbauort |
| 🔧 [Geräte](ANLEITUNG.md#7-geräte-und-störungen) | Datenblatt, Handbuch, Wartung, leere Batterien und Ausfälle |
| 🪟 [Rollläden, Tore, Fenster und Türen](ANLEITUNG.md#6-rollläden-tore-fenster-und-türen) | Fahren und schwenken im Modell mit |
| 🌙 [Gute Nacht](ANLEITUNG.md#12-gute-nacht-und-rückfragen) | Zeigt, was noch offen ist, und schaltet den Rest auf einmal aus |
| 🕙 [Ruheansicht](ANLEITUNG.md#10-ruheansicht-fürs-wandtablet) | Große Uhr, bis jemand das Tablet berührt |

Läuft am Handy und am Tablet, hell und dunkel. Es wird nichts von fremden Servern geladen.

## Loslegen

1. In Home Assistant (ab 2026.11) **Einstellungen, Marketplace, „Add from link“**. Dieses Repo eintragen, Typ Dashboard. Ältere Versionen: HACS, „Benutzerdefinierte Repositories“.
2. Genauso die Integration **[HA Live Twin Core](https://github.com/korkfabrik/ha-live-twin-core)** einrichten, Typ Integration, und dort dein Modell hochladen. So bekommen es nur angemeldete Nutzer.
3. Manuelle Karte anlegen:

```yaml
type: custom:ha-live-twin
etagen:
  - id: eg
    name: Erdgeschoss
    modell: /api/live_twin/eg.glb
```

Wie es weitergeht, steht Schritt für Schritt in der **[Anleitung](ANLEITUNG.md)**.

Alle Rechte vorbehalten. Fremde Bibliotheken stehen in [`LIZENZEN.md`](LIZENZEN.md). Die Bilder zeigen ein Beispielhaus.
