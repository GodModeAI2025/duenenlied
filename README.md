# Dünenlied

[**Spielen**](https://godmodeai2025.github.io/duenenlied/)

[**Spielszene als GIF** · 3,0 s](bilder/spiel.gif) · [Vorher und nachher](PROMPT.md#bildvergleich) · [Steuerung](PROMPT.md#bedienung) · [Architektur](docs/ARCHITEKTUR.md)

Ein Himmelswal zieht von der Rosenwüste durch das Nachtmeer in die Lichterstadt. Folge seiner Spur oder fliege für dich. Nach zehn Minuten sinkt die Sonne. Niemand kann verlieren.

## Start und Steuerung

„Losgleiten“ anklicken oder die Eingabetaste drücken. Für das Spiel genügen die Datei `index.html` und ein Browser mit WebGL 2. Three.js 0.180.0 ist eingebettet. Alleine kannst du auch ohne Netz spielen. Modelle, Texturen und Ton entstehen im Browser.

- Pfeile oder WASD ändern Höhe und Richtung. Mit der Maus gedrückt ziehen. Auf dem Handy links den Finger bewegen.
- In der Nähe des Wals hörst du seinen Ruf. Lichtpunkte führen zum nächsten Ring. Beim Durchflug fügt der Gleiter dem Lied einen Ton hinzu.
- Im Einzelspiel mit P oder Escape pausieren oder weiterspielen.
- Der Lautsprecher schaltet den Ton um.

## Online zu zweit

Beide Gleiter folgen demselben Wal. Jeder durchflogene Ring steuert einen Ton zum gemeinsamen Lied bei. Der Abschied erfolgt nach zehn Minuten aktiver Flugzeit.

1. Auf der Startseite „Online zu zweit“ wählen. „Raum erstellen“ anklicken und den Link an eine Person schicken. Den Tab geöffnet lassen.
2. Link auf dem zweiten Gerät öffnen und „Beitreten“ wählen. Sobald beide da sind, startet die erste Person die Runde.
3. Die Online-Anzeige öffnet die gemeinsame Pause. Nach einer kurzen Unterbrechung auf „Fortsetzen“ drücken. Für eine Revanche stimmen beide zu.

Die Leitung berechnet den gemeinsamen Spielstand. Die zweite Seite übermittelt ihre Eingaben. Das Spiel prüft Form, Werte und Rundenkennung der empfangenen Nachrichten. Die Reaktionszeit auf dem zweiten Gerät hängt von der Verbindung ab.

Den Link privat behandeln. Er öffnet den freien Platz. Für den Verbindungsaufbau werden PeerJS Cloud und Google STUN verwendet. Beim direkten Spielen kann die andere Person deine IP-Adresse sehen. Bei gesperrten Verbindungen hilft gegebenenfalls ein eigener TURN-Server. Einstellungen dafür bleiben im Tab. Wird der Tab mit dem Spielstand geschlossen, ist die Runde beendet. [Technik und Datenschutz](docs/ARCHITEKTUR.md)

Die Einstellung für den Ton bleibt lokal im Browser.

## Bildvergleich

Der Wal dreht sich vor der tiefen Sonne langsam auf den Rücken. Die Kamera zeigt die helle Unterseite, die gefächerten Flossen und die bewegliche Fluke. Beide Aufnahmen zeigen denselben Spielschritt 3775 bei gleicher Eingabe und 1152 × 648 Pixeln.

| Vorher | Nachher |
| --- | --- |
| [![Erste Fassung](bilder/vorher.jpg)](bilder/vorher.jpg) | [![Geprüfte Fassung](bilder/nachher.jpg)](bilder/nachher.jpg) |

### Erster Durchgang

1. Die Schattenkanten auf den Dünen sahen aus wie Treppen. Aus der Steigung der Sandfläche entstehen glatte Grenzen zwischen den beiden Druckfarben.
2. Der Ringplanet verdeckte die Schrift. Er steht auf der anderen Seite und die Fernsilhouette hat gestaffelte Kuppen.
3. Die Fluke verschwand bei der Drehung. Sie kippt jetzt zusätzlich zur Bewegung der Wirbelsäule.
4. Zu viele bunte Steine lagen vor dem Kopf des Wals. Die Mitte bleibt freier, die kleineren Steine treiben am Rand.
5. Der Wal drehte sich unterhalb der Sonne. Die Ausrichtung berücksichtigt Höhe und Entfernung des Gleiters.

### Drei weitere Durchgänge

**Runde 1**

- Den Flügeln fehlte Bewegung. Zwei flatternde Bänder zeigen Wind und Richtungswechsel.
- Ein Ring verschwand beim Durchfliegen. Er weitet sich nun und zieht am Bildrand vorbei.
- Die Sonne ging in der Berglinie unter. Ein zweiter, schmaler Farbsaum setzt den Rand ab.

**Runde 2**

- Die Dächer endeten alle gleich. Antennen, Lichtbänder und Turmspitzen durchbrechen die Linie.
- Beim Steigen verschwand der Wal am unteren Rand. Ein Teil der Blickrichtung folgt seiner Höhe.
- Der Durchflug war akustisch deutlicher als im Bild. Ein kurzer Kranz aus hellen Strichen fliegt hinter dem Gleiter zurück.

**Runde 3**

- Bei der Walrolle konnte ein Gleiter aus dem Bild geraten. Zu zweit hängt der Abstand der Kamera von der Spannweite beider Flugbahnen ab.
- Die Vögel waren kleine Striche. Ein heller Kopf und längere bewegliche Flügel machen sie kenntlich.
- Die Dünen hörten bei großem Abstand vor der Kamera auf. Das Gelände reicht nun bis unter beide Gleiter.

## Prüfung und Grenzen

Der Test gleitet durch einen Ring, entfernt sich vom Wal, kehrt zur Drehung zurück und durchfliegt die drei Orte. Erst der 36.000. Spielschritt beendet die Reise. Online treffen beide den ersten Ring und hören gemeinsam zwei Töne. Für die erste Sichtung, die drei Verbesserungsrunden und die Schlusskontrolle entstanden je zwölf Bilder in Chrome, davon jeweils mindestens zwei im beschriebenen Moment. Die Bildfolge lässt sich mit Node.js, Playwright und installiertem Google Chrome erneut erzeugen. Der Test steuert den Animationstakt und verwendet die Eingaben des Spiels.

```sh
npm ci --ignore-scripts
node test.cjs duenenlied-bilder
```

Bei normalem Browser-Takt ergab die kurze Messung in Chrome auf einem Mac mit M5 Max 60 Bilder pro Sekunde bei 1440 × 810 Renderpixeln. 95 Prozent der Zeitabstände lagen bei höchstens 16,8 ms. Die Leistung auf anderen Geräten kann abweichen. Schmale Bildschirme und Touch wurden in Chrome emuliert. Die Druckpunkte und Konturen entstehen in einem Bilddurchlauf auf dem Grafikchip. Die kleinen Steine teilen sich eine Geometrie.

Die Farben wechseln stufenweise. Auf schmalen Geräten werden die Gleiter kleiner, wenn sie sich weit voneinander entfernen. Der Gesang ist ein synthetischer Klang. Die zehn Minuten zählen aktive Spielzeit.

## Nachbauen und prüfen

Für die Entwicklung braucht es Node.js, npm und Google Chrome. Firefox und WebKit werden für die zusätzliche Browserprüfung über Playwright installiert.

```sh
npm ci --ignore-scripts
npm run build
npm run check
npm test
npx playwright install firefox webkit
npm run test:browser
npm run test:online
```

Die Browserprüfung startet die Datei und eine lokale Website jeweils in Chrome, Firefox und WebKit. Sie kontrolliert in Chrome zusätzlich ausgewählte Hinweise zur Barrierefreiheit mit axe-core. Die Online-Prüfung benötigt Internet. Zwei getrennte Chrome-Prozesse öffnen einen echten Raum, unterbrechen die Verbindung und prüfen Fortsetzen, Ergebnis, Revanche und Verlassen. Das ist keine Prüfung an zwei physischen Geräten in verschiedenen Netzen.

[Projektauftrag und Erkenntnisse](PROMPT.md) · [Architektur](docs/ARCHITEKTUR.md)
