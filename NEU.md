**Nach dem Update eine Zeile ändern:** Die Karte heißt jetzt wie dieses Repo. Schreib im Dashboard `type: custom:ha-live-twin` statt `type: custom:haus-3d-karte`. Der alte Name gilt nicht mehr, bis dahin zeigt Home Assistant an der Stelle einen Fehler.

- Die YAML darf außerhalb des Dashboards liegen: `datei: /api/live_twin/karte.yaml`. So kommt sie zusammen mit den Modellen von deiner Netzwerkfreigabe. Braucht HA Live Twin Core ab 0.2.0
- Temperaturen und Thermostate stehen nur noch in der Ansicht „Wärme“. Die normale Ansicht wird dadurch ruhiger
- Dort erscheinen jetzt auch Fühler, die keinem Raum zugeordnet sind. Auf Etagen ohne Wärmekarte findest du Temperaturen bei „Geräte“
- Soll ein Wert immer zu sehen sein, schreib beim Symbol `zeigen: immer` dazu
- Lampen unter einem Vordach leuchten nicht mehr durch das Dach an die Wand darüber
