# Anleitung

![Erdgeschoss des Beispielhauses mit zwei leuchtenden Lampen](bilder/licht.png)

Erst [einbauen](#einbauen-und-aktualisieren), dann die YAML schreiben.

Fang mit dem kleinsten Stück an und häng Block für Block an. Jeder Block ist freiwillig, nur `etagen` muss sein. Nach jedem Schritt speichern und ansehen, dann weißt du bei einem Fehler, woher er kommt.

1. [Das Kleinste, was läuft](#1-das-kleinste-was-läuft)
2. [Objektnamen und Koordinaten finden](#2-objektnamen-und-koordinaten-finden)
3. [Lampen und Schalter](#3-lampen-und-schalter)
4. [Symbole und Messwerte](#4-symbole-und-messwerte)
5. [Räume und Wärmekarte](#5-räume-und-wärmekarte)
6. [Rollläden, Tore, Fenster und Türen](#6-rollläden-tore-fenster-und-türen)
7. [Geräte und Störungen](#7-geräte-und-störungen)
8. [Rauch, Kohlenmonoxid, Wasser](#8-rauch-kohlenmonoxid-wasser)
9. [Strom](#9-strom)
10. [Ruheansicht fürs Wandtablet](#10-ruheansicht-fürs-wandtablet)
11. [Wetter](#11-wetter)
12. [Gute Nacht und Rückfragen](#12-gute-nacht-und-rückfragen)
13. [Aussehen und alte Tablets](#13-aussehen-und-alte-tablets)
14. [Wenn etwas nicht klappt](#14-wenn-etwas-nicht-klappt)
15. [Deine YAML hat noch den Block `karte`](#15-deine-yaml-hat-noch-den-block-karte)

Ein vollständiges Beispiel am Stück liegt in [`beispiel/karte.yaml`](beispiel/karte.yaml). Alle Namen mit `beispiel` ersetzt du durch deine eigenen.

## Einbauen und aktualisieren

1. In Home Assistant (ab 2026.11) Einstellungen, Marketplace öffnen und „Add from link“ wählen. `https://github.com/korkfabrik/ha-live-twin` eintragen, Typ Dashboard. Dafür fragt Home Assistant einmal nach einer Anmeldung bei GitHub. In älteren Versionen geht dasselbe in HACS unter „Benutzerdefinierte Repositories“.
2. Karte installieren und die Seite neu laden. Die Ressource wird von selbst eingetragen, außer du verwaltest sie in YAML.

### Modelle einspielen: mit der Integration

Dein Modell zeigt Grundriss, Fenster und Türen. Die Integration **[HA Live Twin Core](https://github.com/korkfabrik/ha-live-twin-core)** gibt es nur an angemeldete Nutzer heraus. Das ist der empfohlene Weg.

1. Wieder „Add from link“: `https://github.com/korkfabrik/ha-live-twin-core`, Typ Integration. Danach Home Assistant neu starten.
2. Einstellungen, Geräte & Dienste, Integration hinzufügen, „HA Live Twin Core“. Den Ordner mit neuen Modellen kannst du leer lassen.
3. Dort auf das Zahnrad, „Modell hochladen“. Erlaubt sind `.glb` und `.glb.gz`. Aus `eg.glb` wird die Adresse `/api/live_twin/eg.glb`, sie kommt später in die YAML.

Modelle lassen sich auch von einer Netzwerkfreigabe holen, wie das geht, steht in der [Beschreibung der Integration](https://github.com/korkfabrik/ha-live-twin-core#drei-wege-für-neue-modelle).

<details>
<summary>Ohne Integration, ohne Schutz</summary>

Die Karte läuft auch mit Modellen aus `/config/www/haus/`. In der YAML heißt die Adresse dann `/local/haus/eg.glb?v=1`. Änderst du das Modell, zähl `v` hoch, sonst zeigt der Browser das alte.

Dateien unter `/config/www/` liefert Home Assistant ohne Anmeldung aus: Wer deine Adresse und den Dateinamen kennt, kann das Modell herunterladen. Nimm nicht `www/community/`, diesen Ordner ersetzt jedes Update.

**Später umsteigen:** Modelle über die Integration hochladen, in der YAML `/local/haus/eg.glb?v=1` durch `/api/live_twin/eg.glb` ersetzen, jede Etage einmal öffnen und erst dann die alten Dateien unter `/config/www/` löschen.

</details>

### YAML von der Netzwerkfreigabe

Erzeugst du Modelle und YAML zusammen, etwa aus Blender, muss die YAML nicht im Dashboard stehen. Leg sie neben die Modelle auf die Netzwerkfreigabe. Der Dateiname ist frei, nur die Endung muss `.yaml` sein. Die Integration (ab 0.3.0) erkennt sie am Inhalt und bietet beides zusammen als Update „Hausmodelle“ an. Im Dashboard bleibt nur:

```yaml
type: custom:ha-live-twin
datei: /api/live_twin/karte.yaml      # hier dein Dateiname
```

Die fertige Adresse steht beim Zahnrad der Integration.

- **Inhalt:** In der Datei steht dasselbe wie sonst im Dashboard, auch der frühere Aufbau mit `karte` geht. Speichere sie als UTF-8.
- **Abweichungen:** Was im Dashboard neben `datei` steht, geht vor. So bekommt ein altes Tablet `leistung: niedrig`, ohne dass du eine zweite Datei brauchst. Ersetzt wird immer der ganze Block.
- **Fehler:** Eine YAML mit Schreibfehlern wird nicht übernommen, die bisherige läuft weiter. Passt nur ein Feld nicht, etwa eine Etage ohne Modell, zeigt die Karte die Meldung an.
- **Ohne Freigabe:** Du kannst die Datei auch selbst nach `/config/live_twin/` legen.
- `!secret` und `!include` gehen darin nicht.

#### Neue Dateien kommen von selbst

Mit der Integration ab 0.5.0 holen sich offene Karten neue Modelle und eine neue YAML selbst, sobald du bei „Hausmodelle“ auf „Aktualisieren“ tippst oder ein Modell hochlädst. Etage und Blick bleiben, das alte Modell bleibt bedienbar, bis das neue geladen ist.

- **Gerade in Benutzung:** Die Karte wartet, bis sie etwa zehn Sekunden niemand berührt und kein Blatt offen ist, höchstens rund zwei Minuten.
- **Fehler in der neuen YAML:** Die bisherige läuft weiter, unten steht kurz ein Hinweis. Den genauen Grund siehst du, wenn du die Seite neu lädst.
- **Von Hand kopiert:** Dateien, die du selbst nach `/config/live_twin/` legst, meldet die Integration nicht. Ein Modell kommt dann beim nächsten Etagenwechsel, eine YAML beim Neuladen der Seite.
- **YAML im Dashboard:** Hier kommen nur die Modelle von selbst. Änderungen an der YAML übernimmt das Dashboard wie gewohnt.

### Updates und alte Fassungen

**Updates** stehen unter Einstellungen bei den anderen, manchmal erst nach 48 Stunden. Danach die Seite neu laden.

**Name der Karte:** Seit 0.16.0 heißt sie in der YAML `custom:ha-live-twin`. Der frühere Name `custom:haus-3d-karte` gilt nicht mehr: Ändere nach dem Update im Dashboard die Zeile `type:`.

**Früher von Hand eingespielt?** Dann lösche unter Einstellungen, Dashboards, Ressourcen den alten Eintrag mit `/local/`. Sonst kann weiter die alte Version laufen.

## 1. Das Kleinste, was läuft

Dashboard bearbeiten, Karte hinzufügen, „Manuell“ wählen und das hier einfügen:

```yaml
type: custom:ha-live-twin
etagen:
  - id: eg
    name: Erdgeschoss
    modell: /api/live_twin/eg.glb
```

`/api/live_twin/eg.glb` ist das Modell `eg`, das du über die [Integration](#modelle-einspielen-mit-der-integration) hochgeladen hast. Ein neues Modell erscheint beim nächsten Laden der Seite.

Mehrere Etagen und eine Ansicht vom ganzen Haus:

```yaml
start: eg                  # welche Etage zuerst zu sehen ist
uebersicht: haus           # hier erscheinen Störungen aller Etagen und die Stromleitungen
etagen:
  - { id: haus, name: Haus, modell: "/api/live_twin/haus.glb" }
  - { id: eg, name: EG, titel: Erdgeschoss, modell: "/api/live_twin/eg.glb" }
  - { id: og, name: OG, titel: Obergeschoss, modell: "/api/live_twin/og.glb" }
```

`id` denkst du dir aus. Überall, wo später `etage:` steht, ist genau diese `id` gemeint. `name` steht auf dem Knopf, `titel` als Überschrift.

## 2. Objektnamen und Koordinaten finden

Die Karte muss wissen, wo im Modell etwas sitzt. Dafür gibt es zwei Wege:

- **`objekt`**: Name eines Teils im Modell. In Blender steht er rechts oben in der Liste (Outliner). Groß- und Kleinschreibung zählt. Gemeint ist der Name des Objekts, nicht der des Netzes darunter.
- **`x`, `y`, `z`**: eine Stelle in Metern. `x` ist rechts, `y` ist oben, `z` ist nach vorn.

**Achtung bei Blender:** Dort ist Z oben, in der GLB ist es Y. Mit der üblichen Einstellung „+Y Up“ beim Export rechnest du so um:

| In der YAML | In Blender |
|---|---|
| `x` | X |
| `y` | Z |
| `z` | minus Y |

Eine Lampe bei X 2, Y 3, Z 2.4 in Blender steht in der YAML also als `x: 2, "y": 2.4, z: -3`.

Setz `y` in Anführungszeichen. Home Assistant liest ein nacktes `y` als „ja“. Die Karte fängt das ab, aber dann steht im Editor plötzlich `true` da.

**Entitäten** findest du in Home Assistant unter Entwicklerwerkzeuge, Zustände.

## 3. Lampen und Schalter

`schalter` verbindet ein Teil des Modells mit einer Entität. Antippen schaltet, Gedrückthalten öffnet das Info-Fenster.

```yaml
schalter:
  - entity: light.beispiel_kueche
    objekt: eg_licht_kueche
  - entity: light.beispiel_wohnen
    objekt: [eg_spot_1, eg_spot_2]     # mehrere Teile, eine Entität
    licht: { form: kegel, reichweite: 5, staerke: 0.6, oeffnung: 55 }
  - entity: switch.beispiel_stehlampe  # ein Schalter, an dem eine Lampe hängt
    objekt: eg_stehlampe
    leuchten: true
  - entity: binary_sensor.beispiel_fenster
    objekt: eg_fenster_rahmen
    farben: { "on": "#e53935" }        # rot, wenn offen
```

| Feld | Bedeutung | Ohne Angabe |
|---|---|---|
| `objekt` | Name im Modell oder Liste. Jedes Teil nur einmal vergeben | Pflicht |
| `name` | eigener Name | Name aus Home Assistant |
| `tippen`, `halten` | `schalten`, `info` oder `nichts` | Lampen, Schalter und Ventilatoren schalten, der Rest zeigt Info |
| `leuchten` | Teil leuchtet, wenn an | nur bei `light` |
| `licht.form` | `rund` nach allen Seiten, `kegel` nach unten, `pendel` nach unten und oben, `linie` für LED-Bänder, `aus` | `rund` |
| `licht.reichweite` | Meter | 3, bei `kegel` und `pendel` 5 |
| `licht.staerke`, `licht.oeffnung` | Helligkeit und Winkel in Grad | 0.6 (`linie` 0.5) und 55 |
| `farbe` | feste Lichtfarbe, z. B. `"#ffd9a0"` | Farbe aus Home Assistant, sonst Warmweiß |
| `farben` | Farbe je Zustand. Geht nicht zusammen mit `leuchten` | keine |

Hängt eine Fensterscheibe an einer Lampe, bleibt sie durchsichtig: Das Licht im Raum sieht man durch das Glas. Bei anderen Entitäten tönt `farben` die Scheibe nur.

`schalten` geht nur bei `light`, `switch`, `input_boolean` und `fan`. Schlösser und Tore öffnen aus Vorsicht immer nur das Info-Fenster.

## 4. Symbole und Messwerte

Ein kleines Schild an einer Stelle. Für alles, was im Modell kein eigenes Teil hat oder eine Zahl zeigen soll.

```yaml
symbole:
  - { etage: eg, entity: sensor.beispiel_temperatur, x: 2.6, "y": 1.4, z: 1.6 }   # nur bei „Wärme“
  - { etage: eg, entity: lock.beispiel_haustuer, objekt: eg_haustuer, icon: "mdi:lock" }
  - { etage: eg, entity: switch.beispiel_steckdose, objekt: eg_steckdose, zeigen: immer }
```

Pflicht sind `etage`, `entity` und ein Ort. Steckdosen, Schalter ohne Lampe und übrige Sensoren siehst du erst mit dem Knopf „Geräte“. Temperaturen und Thermostate erscheinen nur bei „Wärme“, auf Etagen ohne Wärmekarte bei „Geräte“. Soll etwas davon immer dastehen, schreib `zeigen: immer` dazu, mit `zeigen: geraete` kommt es erst bei „Geräte“. `art: wert` zeigt den Zustand als Text, `art: symbol` nur das Zeichen.

Bewegungsmelder (Geräteklasse `motion`, `occupancy` oder `presence`) lassen zusätzlich den Boden ihres Raums leuchten.

## 5. Räume und Wärmekarte

![Wärmekarte im Erdgeschoss](bilder/waerme.png)

Die Karte erkennt Räume an ihren Bodenflächen. Jeder Raum braucht dafür im Modell ein eigenes Bodenteil.

### Räume automatisch aus Home Assistant

```yaml
bereiche: true
```

Die Karte ordnet die Böden dann den **Bereichen** von Home Assistant zu. Heißt das Bodenteil `eg_boden_bad`, gehört es zum Bereich „Bad“ oder „Bad EG“. Der Name muss `boden_` oder `floor_` enthalten.

- **Temperatur und Luftfeuchte:** Es gilt der Sensor, der im Bereich unter **Einstellungen, Bereiche, Bearbeiten** eingetragen ist. Fehlt er, nimmt die Karte den einzigen passenden Sensor des Bereichs. Bei mehreren wählt sie keinen.
- **CO₂:** alle CO₂-Sensoren des Bereichs.
- **Raum antippen:** Lichter, Rollläden und Geräte des Bereichs stehen im Blatt. Schalter (`switch`) zeigen nur ihren Stand, damit keine Kühltruhe aus Versehen ausgeht. Schaltbar werden sie mit `raeume` oder als Symbol.
- **Die YAML geht vor:** Ein Raum mit eigenen `punkte`, `feuchte` oder `co2` behält sie.
- **Ort:** Werte stehen in der Raummitte oder dort, wo der Sensor ein Symbol hat. Genauer geht es nur mit eigenen Koordinaten.
- **Gute Nacht** und die Statuszeile kennen weiterhin nur, was in der YAML steht.

**Stockwerke:** Die Karte ordnet ihre Etagen den Stockwerken von Home Assistant zu, über den Namen oder die Ebene (0 ist das Erdgeschoss). Gibt es „Bad“ auf zwei Etagen, entscheidet dann das Stockwerk des Bereichs. Etagen ohne `name` heißen wie das Stockwerk. Klappt es nicht von selbst, trägst du es bei der Etage ein: `stockwerk: Erdgeschoss`.

Passt der Name eines Bereichs nicht, trägst du ihn ein:

```yaml
raeume:
  - { boden: eg_boden_hwr, bereich: Technik }
  - { boden: eg_boden_flur, bereich: false }     # diesen Raum nicht zuordnen
```

Was nicht zugeordnet ist, nennt die Diagnose: „Geräte“ antippen, dann unten rechts die Versionsnummer.

### Musik im Raum

Läuft in einem Raum etwas, steht dort ein Schild mit dem Titel. Antippen öffnet den Raum, dort stehen Titel, Interpret und die Tasten Zurück, Pause und Weiter, soweit der Player sie kennt. Fernseher zählen mit.

- Mit `bereiche: true` geht das von selbst. Ohne trägst du den Player unter `raeume` bei `geraete` ein.
- Hat der Player schon ein eigenes Symbol, erscheint kein zweites Schild.
- `musik: false` schaltet die Schilder ab.

### Räume selbst eintragen

Trägst du die Böden ein, kannst du Räume antippen, Licht bleibt hinter Wänden, und die Wärmekarte funktioniert.

```yaml
waerme:
  min: 16                  # blau
  max: 24                  # rot
  etagen:
    eg:
      - name: Küche
        boden: eg_boden_kueche
        punkte:
          - { entity: sensor.beispiel_temperatur, x: 2.2, z: 1 }
      - name: Flur
        boden: eg_boden_flur           # ohne Fühler, übernimmt offene Nachbarräume
licht:
  raeume: [og_boden_schlafen]          # Böden, die nicht schon unter waerme stehen
```

Sitzt der Wert in einem Attribut, etwa bei einem Thermostat, geht `{ entity: climate.beispiel_heizung, attribute: current_temperature, x: 1, z: 2 }`.

### Luftfeuchte

Trägst du bei einem Raum `feuchte` ein, bekommt die Ansicht „Wärme“ einen Umschalter zwischen Temperatur und Luftfeuchte. Trockene Räume sind orange, angenehme grün, feuchte blau.

```yaml
waerme:
  feuchte: { min: 30, max: 70 }      # freiwillig, Prozent. Das sind die Vorgaben
  etagen:
    eg:
      - name: Küche
        boden: eg_boden_kueche
        punkte:
          - { entity: sensor.beispiel_temperatur, x: 2.2, z: 1 }
        feuchte: sensor.beispiel_luftfeuchte
```

- **Ort:** Ohne Angabe steht der Wert dort, wo derselbe Sensor schon ein Symbol hat, sonst beim Temperaturfühler des Raums, sonst in der Raummitte. Genau setzt du ihn mit `feuchte: { entity: sensor.beispiel_luftfeuchte, x: 2, z: 1 }`.
- **Mehrere Fühler:** `feuchte: [sensor.beispiel_a, sensor.beispiel_b]`.
- **Raum antippen:** Die Luftfeuchte steht dann neben der Temperatur.
- Auf Etagen ohne Feuchtefühler erscheint kein Umschalter.

### CO₂

Eine Zeile `co2` je Raum, der Umschalter bekommt dann „CO₂“ dazu:

```yaml
waerme:
  co2: { warnung: 1000, alarm: 2000 }     # freiwillig, ppm. Das sind die Vorgaben
  etagen:
    eg:
      - name: Küche
        boden: eg_boden_kueche
        punkte: []
        co2: sensor.beispiel_co2
```

- Bis `warnung` ist der Boden grün, darüber gelb, über `alarm` rot.
- Liegt ein Raum über `warnung`, steht der Wert auch ohne die Ansicht „Wärme“ im Raum, gelb oder rot. Eine Nachricht schickt die Karte nicht, dafür nimmst du eine Automation.
- Ort und mehrere Fühler gehen wie bei der Luftfeuchte.

### Heizen

Der Umschalter „Heizen“ in der Ansicht „Wärme“ zeigt, welche Räume gerade heizen. Das gilt für Fußbodenheizung, Heizkörper und Klimageräte gleich: orange heizt, blau kühlt, grau macht Pause. Am Raum stehen Ist und Soll, etwa `20,5° → 22,0°`. Antippen öffnet den Thermostat, dort verstellst du ihn.

- Mit `bereiche: true` geht das von selbst, sobald der Thermostat (`climate`) in Home Assistant einem Bereich zugeordnet ist.
- Steht ein Thermostat schon unter `punkte`, gilt er auch hier.
- Sonst trägst du ihn beim Raum ein:

```yaml
waerme:
  etagen:
    eg:
      - name: Küche
        boden: eg_boden_kueche
        punkte: []
        heizung: climate.beispiel_kueche
```

Manche Thermostate melden nicht, ob gerade geheizt wird. Der Raum bleibt dann hellgrau, geraten wird nichts. Gibt es für den Heizkreis einen Stellantrieb, ein Ventil oder einen Melder, trägst du ihn dazu ein. An, offen oder mehr als 0 % heißt „heizt“:

```yaml
        heizung: { entity: climate.beispiel_kueche, heizt: switch.beispiel_ventil_kueche }
```

Ohne Thermostat geht `heizung: { heizt: switch.beispiel_ventil_kueche }`. Mehrere Heizkreise schreibst du als Liste. `heizung: false` nimmt einen Raum aus.

### Raum antippen

Das Blatt zeigt Lichter, Rollläden und Geräte des Raums. Darunter stehen Kurven der letzten 24 Stunden für jeden eingetragenen Wert: Temperatur, Luftfeuchte und CO₂. Dafür muss Home Assistant den Verlauf dieser Sensoren aufzeichnen, das ist die Vorgabe.

Was beim Antippen eines Raums fehlt, weil es im Modell keinen Platz hat, ergänzt du so:

```yaml
raeume:
  - { boden: eg_boden_kueche, geraete: [light.beispiel_stehlampe, media_player.beispiel_radio] }
```

## 6. Rollläden, Tore, Fenster und Türen

```yaml
rolllaeden:
  - { objekt: eg_rollladen_kueche, entity: cover.beispiel_rollladen }
tore:
  - { objekt: garage_tor, entity: cover.beispiel_garage, winkel: 84, einschub: 1.5 }
```

Beide müssen im Modell eigene Teile sein. Ein Rollladen wird zu seinem Ursprung hin zusammengeschoben, der Ursprung gehört also an die Oberkante. Beim Tor liegt er ebenfalls oben. Ein Tor geht auch mit einem `binary_sensor`.

### Fenster und Türen schwenken auf

Meldet der Kontakt „offen“, geht der Flügel im Modell sichtbar auf, auf der Etage und im ganzen Haus.

```yaml
fluegel:
  - entity: binary_sensor.beispiel_fenster_kueche
    objekt: [eg_fluegel_kueche, eg_fluegel_kueche_glas]   # Glas und Griff gehen mit
  - entity: binary_sensor.beispiel_haustuer
    objekt: eg_haustuer
    winkel: -80
```

| Feld | Bedeutung | Ohne Angabe |
|---|---|---|
| `objekt` | Flügel im Modell oder Liste. Das erste Teil bestimmt das Scharnier | Pflicht |
| `entity` | Fenster- oder Türkontakt, Dreh-Kipp-Sensor oder `cover` | Pflicht |
| `winkel` | wie weit er aufgeht, in Grad. Geht er zur falschen Seite auf, setz ein Minus davor | 75 |

- **Im Modell:** Jeder Flügel ist ein eigenes Objekt, geschlossen gezeichnet, und der Ursprung des ersten Teils sitzt an der Scharnierkante. Sitzt er woanders, bleibt der Flügel stehen und die Diagnose nennt ihn unter „Flügel ohne Scharnier“. Zweiflügelige Fenster bekommen zwei Einträge, gern mit demselben Kontakt.
- **Gekippt** zeigt die Karte, wenn der Sensor `tilted` oder `gekippt` meldet. Ein einfacher Kontakt kennt nur offen und zu.
- **Fällt der Sensor aus,** bleibt der Flügel in der letzten bekannten Stellung.
- **Lampenlicht** rechnet weiter mit geschlossenen Flügeln, es fällt also nicht durch die offene Tür. Der Sonnenschatten wandert mit.

## 7. Geräte und Störungen

`zwilling` bringt den Störungsknopf, Datenblätter und „Alles gut“. `zwilling: {}` genügt schon: Dann meldet die Karte leere Batterien und Ausfälle für alles, was unter `symbole` steht.

```yaml
zwilling:
  batterie_min: 15                     # Prozent, darunter gibt es eine Warnung
  offline_minuten: 10                  # so lange darf etwas schweigen
  hoehen: { ug: -2.6, eg: 0, og: 2.7 } # Höhe der Etagen in der Übersicht, Meter
  ignorieren: [sensor.beispiel_egal]   # dafür nie melden
  geraete:
    - id: waschmaschine
      name: Waschmaschine
      etage: ug
      x: 1.3
      "y": 0.9
      z: -5.4
      entity: switch.beispiel_waschmaschine
      werte: [sensor.beispiel_waschmaschine_leistung]
      info: { Hersteller: Beispiel, Typ: W1 }
      anleitungen:
        - { name: Handbuch, url: /local/anleitungen/waschmaschine.pdf }
      wartung: { text: Flusensieb, letzte: "2026-01-15", tage: 90 }
      stoerung:
        - { entity: sensor.beispiel_waschmaschine_leistung, ueber: 2500, text: Leistung zu hoch, stufe: warnung }
```

| Feld | Bedeutung |
|---|---|
| `id` | eigener Name, nur einmal vergeben. Als einziges Pflicht |
| `entity` | Hauptentität. Batterie und Problem-Sensoren desselben Geräts findet die Karte dazu |
| `werte` | was im Datenblatt steht |
| `stoerung` | eigene Regeln mit `ueber`, `unter` oder `zustand`. `stufe: warnung` ist gelb, sonst rot |
| `wartung` | `letzte` als Datum oder `entity` mit einem Datum, dazu `tage` |
| `messung: true` | die Entität ist nur ein Messstecker, nicht das Gerät selbst |
| `nachts_offline: true` | keine Störung bei Dunkelheit, für Wechselrichter |
| `notiz` | freier Text |

### Was gerade läuft

**Saug- und Mähroboter** erkennt die Karte von selbst, wenn sie ein Symbol haben, unter `raeume` stehen oder mit `bereiche: true` einem Bereich zugeordnet sind. Arbeiten sie, steht dort ein Schild wie „Sauger saugt“. Antippen zeigt Start, Pause und „Zur Station“. Das Schild steht am eingetragenen Platz, es fährt nicht mit.

**3D-Drucker, Waschmaschine, Spülmaschine** haben in Home Assistant keinen einheitlichen Gerätetyp. Du trägst sie einmal ein:

```yaml
laeuft:
  - name: 3D-Drucker
    boden: ug_boden_hobbyraum                    # oder objekt, oder etage mit x, y, z
    zustand: sensor.beispiel_drucker_zustand
    leistung: sensor.beispiel_drucker_watt       # freiwillig, W oder kW
    fortschritt: sensor.beispiel_drucker_prozent # freiwillig, 0 bis 100
    ende: sensor.beispiel_drucker_ende           # freiwillig, Zeitpunkt oder Restzeit
    kamera: camera.beispiel_drucker              # freiwillig, siehe unten
  - name: Waschmaschine
    boden: ug_boden_waschkueche
    leistung: sensor.beispiel_waschmaschine_watt
    ueber: 5                                     # läuft, solange mehr als 5 W fließen. Das ist die Vorgabe
```

- Am Gerät steht dann „3D-Drucker 63 %“, ohne Fortschritt „bis 18:40“ oder „läuft“. Danach bleibt „fertig“ bis zu drei Stunden stehen, wenn der Sensor das meldet.
- **Zustand oder Leistung:** Eins von beiden genügt. Mit `zustand` entscheidet der Sensor des Geräts, die Leistung steht nur dabei. Ohne `zustand` läuft das Gerät, solange mehr als `ueber` Watt fließen. „Fertig“ gibt es dann nicht.
- **Kamera:** Das Bild steht im Blatt des Geräts und erneuert sich alle zwei Sekunden, solange es offen ist. Antippen öffnet die Kamera in Home Assistant. Muss sie erst eingeschaltet werden, gib den Schalter mit an: `kamera: { entity: camera.beispiel_drucker, schalter: switch.beispiel_drucker_kamera }`. Voraussetzung ist eine `camera`- oder `image`-Entität.
- Übliche Zustände wie `printing`, `run`, `paused`, `finished` und `error` kennt die Karte. Heißen sie bei dir anders, trägst du sie ein: `an: [Druckt, Heizt]` und `fertig: [Abgeschlossen]`.
- Tippst du oben auf den Satz zum Stand, stehen alle laufenden Geräte unter „Läuft gerade“.

## 8. Rauch, Kohlenmonoxid, Wasser

```yaml
rauchmelder:
  - { etage: eg, entity: binary_sensor.beispiel_rauch, name: Flur, x: -1.8, "y": 2.3, z: 1 }
  - { etage: ug, entity: binary_sensor.beispiel_co, name: Heizung, objekt: ug_co_melder, art: kohlenmonoxid }
leckagen:
  - { etage: eg, entity: binary_sensor.beispiel_leck, name: Spüle, x: 2.6, "y": 0.1, z: 1.4 }
```

`art` kennt `rauch` (ohne Angabe), `kohlenmonoxid`, `gas` und `hitze`. Ein `sensor` statt `binary_sensor` braucht dazu den Zustand, der Alarm bedeutet, z. B. `zustand: wet`.

**Die Karte zeigt nur an und ersetzt keinen Rauchmelder.** Eine Nachricht aufs Handy braucht eine Automation.

## 9. Strom

![Leitungen zwischen Dach, Netz, Akku und Haus](bilder/strom.png)

Hast du in Home Assistant das Energie-Dashboard eingerichtet, genügt:

```yaml
energie: true
```

Solar, Netz, Akku und Geräte kommen dann aus **Einstellungen, Dashboards, Energie**. Dort muss jeweils auch der **Leistungssensor** (W oder kW) eingetragen sein, der Zählerstand in kWh reicht nicht. Was fehlt, steht im Blatt hinter der Zusammenfassung. Änderst du dort etwas, tippe in der Karte einmal auf „Strom“.

Lieber selbst eintragen? Sobald `pv`, `netz`, `akku` oder `haus` in der YAML steht, gilt nur noch die YAML:

```yaml
energie:
  pv: [sensor.beispiel_dach, sensor.beispiel_balkon]
  netz: sensor.beispiel_zaehler        # + Bezug, - Einspeisung
  akku: { entity: sensor.beispiel_akku, stand: sensor.beispiel_ladestand }   # + gibt ab, - lädt
```

- Gebraucht wird Leistung in W oder kW, nicht der Zählerstand in kWh.
- Vorzeichen andersherum: `netz: { entity: sensor.beispiel_zaehler, umgekehrt: true }`, genauso beim Akku.
- Zwei Sensoren statt einem: `netz: { bezug: sensor.beispiel_a, einspeisung: sensor.beispiel_b }`, beim Akku `entladen` und `laden`.
- „Gerade 83 % autark“ heißt: So viel vom Verbrauch kommt in diesem Moment nicht aus dem Netz.
- Den Hausverbrauch rechnet die Karte. Eigener Sensor: `haus: sensor.beispiel_verbrauch`.
- Verbraucher findet sie selbst, wenn ein Gerät oder Symbol genau einen Leistungssensor hat. Eine eigene Liste ersetzt das:

```yaml
energie:
  verbraucher:
    - { entity: sensor.beispiel_herd_leistung, name: Herd, etage: eg, x: 3.5, "y": 1, z: 0.5 }
```

- Steht ein Wechselrichter unter `zwilling.geraete`, gilt dessen Name und Platz. Sonst schätzt die Karte die Orte. Genau geht es mit `objekt` oder `x`, `y`, `z`: `netz: { entity: sensor.beispiel_zaehler, x: -4, "y": 0.5, z: 6 }`.

## 10. Ruheansicht fürs Wandtablet

![Große Uhr neben dem Haus](bilder/ruhe.png)

`ruhe: true` genügt. Mit allen Angaben:

```yaml
ruhe:
  nach: 5                              # Minuten ohne Berührung
  temperatur: weather.beispiel_wetter  # oder ein sensor. Nicht nötig, wenn es den Block wetter gibt
  wecken: [event.beispiel_klingel]   # Klingel: event oder binary_sensor
  etage: haus                          # ohne Angabe die Übersicht
  handy: false                         # true: auch auf Karten unter 760 Pixel Breite
```

## 11. Wetter

![Beispielhaus im Schnee](bilder/wetter.png)

`wetter: weather.beispiel_wetter` genügt. Du bekommst einen Knopf mit der Temperatur, Antippen zeigt die nächsten Stunden. In der Übersicht siehst du Regen, Schnee, Nebel und Gewitter am Haus, auf den Etagen nur den Knopf. Wolken schwächen Sonne und Schatten ab.

Hast du eine eigene Wetterstation, gehen ihre Werte vor. Jede Zeile ist freiwillig:

```yaml
wetter:
  entity: weather.beispiel_wetter
  temperatur: sensor.beispiel_aussen
  gefuehlt: sensor.beispiel_gefuehlt
  feuchte: sensor.beispiel_aussenfeuchte
  uv: sensor.beispiel_uv                    # UV-Index, keine W/m²
  regen: sensor.beispiel_regenrate          # mm/h, oder ein binary_sensor
  wind: sensor.beispiel_wind
  windrichtung: sensor.beispiel_windrichtung   # Grad, neigt den Regen
  einstrahlung: sensor.beispiel_einstrahlung   # W/m² oder lx, daraus rechnet die Karte die Wolken
  schneehoehe: sensor.beispiel_schnee       # cm
  effekte: true            # false: nur Knopf und Vorhersage
  bewegung: true           # false: kein fallender Regen oder Schnee, für alte Tablets
```

- Den UV-Index zeigt das Blatt mit Stufe von niedrig bis extrem. Liefert deine Wetter-Entität ihn mit (`uv_index` in ihren Attributen), brauchst du die Zeile `uv` nicht.
- `regen` ist die Regenrate, nicht die Menge des Tages. Ein Sensor in `mm` wird abgelehnt, der Grund steht im Blatt hinter dem Knopf.
- Misst dein Regenmesser 0, regnet es in der Karte nicht, auch wenn der Wetterdienst Regen meldet. Schnee übernimmt sie weiter vom Wetterdienst, weil Regenmesser bei Frost nichts messen.
- Ohne `schneehoehe` liegt Schnee nur, solange es schneit.
- Bei `leistung: niedrig` fällt nichts, und Schnee bleibt nicht liegen. Fallenden Regen und Schnee schaltet `bewegung: true` wieder ein.
- Bei „Bewegung reduzieren“ am Gerät fällt ebenfalls nichts.

### Wetter und Jahreszeit ausprobieren

Du willst Schnee im Juli sehen? Tipp auf „Sonne“ und dann auf „Wetter“, oder im Wetterblatt auf „Anderes Wetter ausprobieren“. Dort wählst du klar, Wolken, Nebel, Regen, Guss, Gewitter oder Schnee, dazu Frühling, Sommer, Herbst oder Winter. Die Uhrzeit stellst du wie gewohnt auf der Kurve.

- Regen, Schnee und Nebel siehst du in der Übersicht, auf den Etagen nur das veränderte Licht.
- Die Jahreszeit stellt das Datum um: Sonne, Mond und Garten passen dann zusammen. Der Garten braucht dafür `jahreszeiten`.
- Es ändert sich nur das Bild. Der Wetterknopf zeigt weiter das echte Wetter, geschaltet wird nichts.
- „Echt“ holt das echte Wetter zurück, „Jetzt“ auch Datum und Uhrzeit. Schließt du das Feld oder kommt die Ruheansicht, ist ebenfalls alles wieder echt.
- Ohne `wetter` in der YAML heißt der Knopf „Jahreszeit“ und zeigt nur diese. Bei `leistung: niedrig` bleibt kein Schnee liegen.

## 12. Gute Nacht und Rückfragen

![Seite „Gute Nacht“ mit offenem Fenster und einer Liste, was ausgeht](bilder/nacht.png)

`gute_nacht: true` genügt. Der Knopf „Nacht“ öffnet eine Seite für das ganze Haus: was noch offen ist, welche Lichter ausgehen und was anbleibt. Geschaltet wird erst mit dem Knopf unten. Vorher kannst du einzelne Zeilen abwählen, das gilt nur für dieses Mal.

```yaml
gute_nacht:
  aus: [media_player.beispiel_fernseher, switch.beispiel_drucker]   # zusätzlich zu allen Lichtern
  an_lassen: [light.beispiel_nachtlicht]
  rolllaeden: true                   # Rollläden zufahren
  skript: script.beispiel_nachtmodus # zusätzlich starten, auch eine scene geht
nachfragen: [switch.beispiel_gefriertruhe, switch.beispiel_router]
```

- `aus` kennt `light`, `switch`, `input_boolean`, `fan` und `media_player`.
- Lichter, bei denen das Antippen mit `tippen: info` oder `nichts` gesperrt ist, bleiben an, außer sie stehen unter `aus`.
- Steht ein Fenster oder eine Tür offen, sind die Rollläden abgewählt. So sperrt niemand jemanden auf der Terrasse aus. Du kannst sie trotzdem anhaken.
- Türen und Tore schließt die Seite nicht ab, sie zeigt sie nur.
- Reagiert etwas nach zehn Sekunden nicht, nennt die Seite es beim Namen.
- „Rückgängig“ holt Lichter, Schalter und Rollläden mit Positionsangabe zurück, nicht aber Fernseher, Lautsprecher und das Skript.

**`nachfragen`** gilt in der ganzen Karte, auch ohne `gute_nacht`: Diese Geräte gehen erst nach einer Rückfrage aus. „Alle Lichter aus“ und „Gute Nacht“ lassen sie an. Außerhalb der Karte, etwa im Info-Fenster oder in Automationen, wirkt das nicht.

## 13. Aussehen und alte Tablets

```yaml
hoehe: 70vh                # oder eine Zahl in Pixeln
hintergrund: "#dfe4e6"     # ohne Angabe hell oder dunkel wie Home Assistant
leistung: niedrig          # für alte Tablets: gröberes Bild, ohne Lichtkegel, Sonne und laufende Leitungen
sonne: { nord: 20 }        # Himmelsrichtung, in die im Modell hinten zeigt. 0 Norden, 90 Osten. false schaltet die Sonne ab
licht:
  kegel: true              # false spart viel Rechenzeit
  schatten: true
  tag: 1                   # Helligkeit bei Tag und Nacht
  nacht: 0.25
bewegung: true             # false: Boden leuchtet nicht bei Bewegung
raumblatt: true            # false: Räume lassen sich nicht antippen
draufsicht: true           # Knopf „2D“: Haus senkrecht von oben. start: beginnt so, false: kein Knopf
```

Den Wert für `nord` musst du nicht ausrechnen: Knopf „Sonne“, dann „Norden“, und schieben, bis die Schatten zu draußen passen. Die Karte zeigt dir die fertige Zeile.

Eine feste Startansicht je Etage gibst du mit `ansicht` an, sonst passt die Karte das Modell ein:

```yaml
etagen:
  - id: eg
    modell: /api/live_twin/eg.glb
    ansicht: { kamera: [4, 11, 9], ziel: [0, 0, 0] }   # x, y, z wie oben
```

**Von oben („2D“):** Du siehst dein Modell wie einen Grundriss, Lampen, Räume, Schilder und Wärmekarte funktionieren wie sonst. Ein Finger verschiebt, zwei Finger zoomen, gedreht wird hier nicht. Nochmal auf die Etage tippen holt das Haus zurück in die Mitte. Jedes Gerät merkt sich, welche Ansicht zuletzt an war. Ein altes Tablet entlastet das nicht, dafür gibt es `leistung: niedrig`.

### Wie schnell es lädt

Beim ersten Öffnen lädt und baut die Karte das Modell, das dauert je nach Größe und Gerät einige Sekunden. Danach behält sie die zuletzt gezeigten Modelle im Speicher, der Wechsel zurück geht dann viel schneller. Mit `leistung: niedrig` ist es neben dem sichtbaren nur eines, das spart Arbeitsspeicher. Spielst du ein neues Modell ein, merkt die Karte das beim nächsten Wechsel und lädt es von selbst.

Dauert das erste Laden zu lange, zeigt die Meldung, woran es liegt:

- **„Modell wird geladen … %“ steht lange:** Die Verbindung bremst. Leg das Modell gepackt ab (`.glb.gz`) und nimm kleinere Bilder als Texturen. Am meisten spart es, das Modell ohne Normalen zu exportieren und gleiche Eckpunkte zusammenzulegen. Die Karte errechnet die Normalen beim Zeichnen. Rundungen wirken dann kantig, wenn sie im Modell weich schattiert waren.
- **„Modell wird aufgebaut“ steht lange:** Das Gerät bremst. Hier helfen weniger Dreiecke im Modell, vor allem bei Kleinteilen wie Steinen, Pflanzen und Möbelgestellen.

### Wer zu Hause ist

```yaml
personen: true             # oder eine Auswahl: [person.beispiel_a, person.beispiel_b]
```

Oben rechts stehen dann Bild oder Anfangsbuchstaben von allen, die zu Hause sind. Antippen zeigt alle Personen und wo sie sind. In der Ruheansicht bleibt das verborgen. Bedenke, dass es am Wandtablet jeder sieht.

### Mond

Nachts steht der Mond in der Übersicht dort, wo er wirklich steht, mit der richtigen Phase. Er wirft schwaches Licht und Schatten. Antippen zeigt Phase, Richtung, Auf- und Untergang. Die Karte rechnet das aus Uhrzeit und Standort in Home Assistant, eine Integration brauchst du nicht.

- Steht er auf deiner Seite des Hauses, also hinter dir, siehst du ihn erst, wenn du das Haus drehst. Im Wetterblatt steht er immer.
- `sonne: { nord: … }` gilt auch für den Mond. Mit `sonne: false` oder `leistung: niedrig` gibt es keinen.
- `mond: false` schaltet ihn ab.

### Jahreszeiten im Garten

```yaml
jahreszeiten: true
```

Der Garten geht dann mit dem Datum: Bäume blühen und treiben aus, werden im Herbst bunt und im Winter kahl, der Rasen wird fahl. Frühblüher und Blüten kommen und gehen. Hecken, Buchs und andere Immergrüne bleiben grün. Auf der Südhalbkugel läuft das Jahr versetzt. Mit einem anderen Datum unter „Sonne“ siehst du den Garten zu dieser Zeit.

Die Karte erkennt Pflanzen am Namen im Modell, zum Beispiel `rasen`, `baum`, `krone`, `laub`, `strauch`, `hecke`, `bluete`, `lavendel`, `hortensie`, `graeser`, auch englisch (`tree`, `lawn`, `hedge`). Heißen sie anders, ordnest du sie zu:

```yaml
jahreszeiten:
  zeigen: herbst           # freiwillig: hält eine Jahreszeit fest. frühling, sommer, herbst oder winter
  laub: [garten_beispiel_a]
  immergruen: [garten_beispiel_b]
  rasen: []
  gras: []
  blueten: []
  ignorieren: [garten_beispiel_c]
```

- Die Karte ändert nur Farben und blendet Teile aus. Kahle Bäume sind durchscheinende Kronen, Äste zeichnet sie nicht dazu.
- Wie viele Pflanzen erkannt sind, steht in der Diagnose: „Geräte“ antippen, dann unten rechts die Versionsnummer.

## 14. Wenn etwas nicht klappt

**Zuerst die Diagnose:** „Geräte“ antippen, dann unten rechts die Versionsnummer. Dort steht, welche Entitäten es in Home Assistant nicht gibt und welche Objektnamen im Modell fehlen. Öffne vorher jede Etage einmal, erst dann kennt die Karte alle Modelle.

| Was du siehst | Woran es meist liegt |
|---|---|
| „Custom element doesn't exist: haus-3d-karte“ | Die Karte heißt seit 0.16.0 `custom:ha-live-twin`, Zeile `type:` ändern |
| Kasten mit „ha-live-twin: …“ | Die Meldung nennt Block und Feld, die nicht passen |
| Ein Block tut gar nichts | Schreibfehler im Feldnamen oder falsch eingerückt. Unbekannte Felder übergeht die Karte ohne Meldung |
| „Datei liegt nicht in /config/live_twin …“ | Die Integration ist nicht eingerichtet, oder das Modell heißt dort anders als in der YAML |
| „Modell nicht geladen (HTTP 404)“ | Nur bei `/local/…`: Pfad oder Dateiname falsch. `/local/` heißt `/config/www/` |
| Noch das alte Modell | Von Hand kopiert oder Integration älter als 0.5.0: Etage wechseln oder Seite neu laden. Bei `/local/…` zusätzlich `?v=` hochzählen |
| Symbol sitzt falsch | Y und Z vertauscht oder das Minus vergessen, siehe [Abschnitt 2](#2-objektnamen-und-koordinaten-finden) |
| Lampe leuchtet nicht | Objektname prüfen. Bei `switch` fehlt `leuchten: true` |
| Raum lässt sich nicht antippen | Sein Boden steht weder unter `waerme` noch unter `licht.raeume`. Mit `bereiche: true` fehlt der passende Bereich |
| Es regnet draußen, aber nicht in der Karte | Regen fällt nur in der Übersicht. Oder dein Regenmesser meldet 0, er geht vor |
| Haus „unbekannt“ beim Strom | Ein Sensor antwortet nicht oder ein Vorzeichen ist falsch. Der Grund steht in der Liste |
| Neue Version, alte Karte | Seite neu laden, am Handy die App ganz schließen |

## 15. Deine YAML hat noch den Block `karte`

Der frühere Aufbau mit `karte`, `floors`, `markers` und `interactive_objects` läuft weiter, umschreiben musst du nichts. Neue Blöcke kommen auf die oberste Ebene, neben `karte` und nicht hinein:

```yaml
type: custom:ha-live-twin
karte:
  floors: []               # dein bisheriger Inhalt bleibt, wie er ist
ruhe: true
energie:
  pv: [sensor.beispiel_dach]
```

Das geht mit allen Blöcken aus dieser Anleitung außer `etagen`, `schalter` und `symbole`. Die baut die Karte in diesem Fall aus `karte` und übergeht, was sonst dort steht. Neue Lampen und Schilder trägst du also weiter unter `interactive_objects` und `markers` ein.
