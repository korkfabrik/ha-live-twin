# HA Live Twin

Karte für Home Assistant, die ein eigenes 3D-Hausmodell (GLB) zeigt: Lampen mit Licht und Schatten, Sonnenstand, Wärmekarte, Rollläden, Geräte und Störungen. Modell und Konfiguration bringst du selbst mit, hier liegt nur die fertige Karte.

## Einrichten

1. In Home Assistant (ab 2026.11) Einstellungen, Marketplace öffnen und „Add from link“ wählen. Die Adresse dieses Repos eintragen, Typ Dashboard. Dafür fragt Home Assistant einmal nach einer Anmeldung bei GitHub. In älteren Versionen geht dasselbe in HACS unter „Benutzerdefinierte Repositories“.
2. Die Karte installieren und die Seite neu laden. Die Ressource wird von selbst eingetragen, außer du verwaltest sie in YAML.
3. Modelle nach `/config/www/haus/` legen, nicht nach `www/community/`. Der Ordner wird bei jedem Update ersetzt.
4. Manuelle Karte anlegen. Wie die YAML aufgebaut ist, steht Schritt für Schritt in der [Anleitung](ANLEITUNG.md), alles am Stück in [`beispiel/karte.yaml`](beispiel/karte.yaml).

Hast du die Karte vorher von Hand eingespielt, lösche unter Einstellungen, Dashboards, Ressourcen den alten Eintrag mit `/local/`. Sonst kann weiter die alte Version laufen.

## Gut zu wissen

Dateien unter `/config/www/` liefert Home Assistant ohne Anmeldung aus. Wer deine Adresse und den Dateinamen kennt, kann ein Modell dort herunterladen. Mit der Integration [HA Live Twin Core](https://github.com/korkfabrik/ha-live-twin-core) bekommen es nur angemeldete Nutzer.

## Update

Neue Versionen stehen unter Einstellungen bei den anderen Updates, bei Repos über Link nach bis zu 48 Stunden. Danach die Seite neu laden.

## Rechte

Alle Rechte vorbehalten. Enthaltene fremde Bibliotheken stehen in `LIZENZEN.md`.
