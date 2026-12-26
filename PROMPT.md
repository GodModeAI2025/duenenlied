# Projektauftrag für Dünenlied

## Spielidee und Umsetzung

14. Fly with a whale over the dunes

Build me a calm 3D browser game where I fly next to a whale over coloured dunes.
What I do: I glide. Up, down, left, right, nothing else. If I stay close to the whale, it sings and shows me the way.
The look: like a printed poster that moves. Flat strong colours, black lines, small print dots in the shadows. No soft shading at all.
The moment: the whale swims in front of a giant sun and turns slowly on its back.
The world: green and pink dunes with thin lines, a red and orange sky in stripes, a planet with rings, birds, small stones that hang in the air.
The colours change with every place: desert, night, a city of lights.
The sound: soft and long notes from code. Every ring I fly through adds one more note to the song.
The goal: there is none and nobody can lose. After ten minutes the sun goes down and the whale says goodbye.

How to build it:
- Make one page, index.html, in this folder. Use three.js from a CDN. Build every model, picture and sound in code. Nothing to download, nothing to pay for.
- Light comes first, and it fits the weather and the time of day: soft shadows, a real sky that also lights the world, fog that gets thicker far away, film colours and a little glow.
- Nothing may look like clean plastic. Every surface gets small bumps, dirt and a change of colour. No boxes and balls as bodies: round shapes that grow into each other, with joints that move.
- The camera follows softly, gets wider with speed and shakes for a moment on a hit.
- Sound from code: the thing we ride or hold, the wind, every hit.
- It starts with one click and shows the keys for a few seconds. It works with a keyboard and a mouse, and with a finger on a phone.
- 60 pictures a second on a normal laptop. Draw grass, trees and stones as instances, and lower the resolution if it gets slow.
- Now play it yourself. Open it in a hidden Chrome window, press the keys, take 12 screenshots from start to end, two of them exactly in the moment I described, and look at them. Name the three ugliest things and fix them. Do this three times.
- At the end tell me how to start the game and what is still weak.

## Ergänzender Grafikauftrag

17. Make my game look good

Make my browser game look much better. The game is in this folder.
What must stay: how it plays, the keys, the speed, the levels and all rules. Do not make the world bigger and do not add new modes.
First look: start the game, play it and take 12 screenshots. Write down the five things that make it look cheap, the worst first.
Then fix them in this order: light and shadows, the sky and the air far away, the surfaces, the colours of the picture, the camera. Small things like grass, dust and sparks come last.
Show me one picture from before and one from after, from the same place in the game.
If something would make the game slower than 60 pictures a second on a normal laptop, leave it out and tell me.

## Ergänzungen zum Einzelspiel

Veröffentliche das Spiel in einem eigenen öffentlichen Git-Repository mit GitHub Pages. Die gesamte Anwendung öffnet sich direkt als `index.html`. Behalte beim Verbessern der Grafik die ursprünglichen Regeln und Eingaben bei. Ergänze ausdrücklich den Online-Modus für zwei getrennte Geräte per Einladungslink.

Beide Gleiter folgen demselben Wal. Jeder durchflogene Ring steuert einen Ton zum gemeinsamen Lied bei. Der Abschied erfolgt nach zehn Minuten aktiver Flugzeit.

Prüfe vor eigener Physik, Gelände, Navigation oder Effekten geeignete Bibliotheken. Bewerte Jolt Physics, Godot, Terrain3D, Godot Voxel, Recast Navigation und Effekseer nach der konkreten Aufgabe und der Browserplattform. Nutze eine festgelegte Three.js-Fassung vom CDN und bette sie beim Bau mit der Lizenz ein. Die Entscheidung und ihre Kosten stehen im [Bauplan](docs/ARCHITEKTUR.md).

## Erkenntnisse aus den Proben

Three.js verformt den Wal mit einem Skelett aus sieben Gelenken. Flossen und Fluke folgen der Bewegung. Eine Tiefentextur liefert die schwarze Kontur, dunkle Farben erhalten ein Punktraster. Die gemeinsame Liste der durchflogenen Ringe enthält nur laufende Nummern. Aus ihnen bilden beide Geräte ihren Klang vor Ort mit Web Audio.

- Die Schattenkanten auf den Dünen sahen aus wie Treppen. Aus der Steigung der Sandfläche entstehen glatte Grenzen zwischen den beiden Druckfarben.
- Der Ringplanet verdeckte die Schrift. Er steht auf der anderen Seite und die Fernsilhouette hat gestaffelte Kuppen.
- Die Fluke verschwand bei der Drehung. Sie kippt jetzt zusätzlich zur Bewegung der Wirbelsäule.
- Zu viele bunte Steine lagen vor dem Kopf des Wals. Die Mitte bleibt freier, die kleineren Steine treiben am Rand.
- Der Wal drehte sich unterhalb der Sonne. Die Ausrichtung berücksichtigt Höhe und Entfernung des Gleiters.

**Sichtung 1**

- Den Flügeln fehlte Bewegung. Zwei flatternde Bänder zeigen Wind und Richtungswechsel.
- Ein Ring verschwand beim Durchfliegen. Er weitet sich nun und zieht am Bildrand vorbei.
- Die Sonne ging in der Berglinie unter. Ein zweiter, schmaler Farbsaum setzt den Rand ab.

**Sichtung 2**

- Die Dächer endeten alle gleich. Antennen, Lichtbänder und Turmspitzen durchbrechen die Linie.
- Beim Steigen verschwand der Wal am unteren Rand. Ein Teil der Blickrichtung folgt seiner Höhe.
- Der Durchflug war akustisch deutlicher als im Bild. Ein kurzer Kranz aus hellen Strichen fliegt hinter dem Gleiter zurück.

**Sichtung 3**

- Bei der Walrolle konnte ein Gleiter aus dem Bild geraten. Zu zweit hängt der Abstand der Kamera von der Spannweite beider Flugbahnen ab.
- Die Vögel waren kleine Striche. Ein heller Kopf und längere bewegliche Flügel machen sie kenntlich.
- Die Dünen hörten bei großem Abstand vor der Kamera auf. Das Gelände reicht nun bis unter beide Gleiter.

## Erneute Abnahme

Der Test gleitet durch einen Ring, entfernt sich vom Wal, kehrt zur Drehung zurück und durchfliegt die drei Orte. Erst der 36.000. Spielschritt beendet die Reise. Online treffen beide den ersten Ring und hören gemeinsam zwei Töne. Der Wal dreht sich vor der tiefen Sonne langsam auf den Rücken. Die Kamera zeigt die helle Unterseite, die gefächerten Flossen und die bewegliche Fluke. Prüfe den Vergleich bei identischer Eingabefolge. Miss die Bildrate mit laufender Uhr. Prüfe Start und Steuerung bei 320 Pixeln Breite, Hoch- und Querformat. Spiele zu zweit bis zur Wertung, trenne den Datenkanal und prüfe Wiederaufnahme und Revanche. Protokolliere, was wirklich auf Geräten und was in Browserprozessen geprüft wurde.

Die Farben wechseln stufenweise. Auf schmalen Geräten werden die Gleiter kleiner, wenn sie sich weit voneinander entfernen. Der Gesang ist ein synthetischer Klang. Die zehn Minuten zählen aktive Spielzeit.

## Grafik und Steuerung · 26. Dezember 2026

Gleite dem Himmelswal von der Rosenwüste bis in die Lichterstadt hinterher. Triff die Ringe in seiner Spur. Erhalte Regeln, Spielstände und vorhandene Spielarten. Nutze die bestehende Darstellung und Eingabesteuerung. Zeige die nächste Aktion vor dem Auslösen und gib nach der Eingabe eine sichtbare Rückmeldung. Bewahre das Solospiel ohne Netz und den zweiten Platz per Einladungslink.

### Bedienung

Pfeile / WASD – Gleiten · Maus ziehen – Richtung wählen

Links den Kreis ziehen. Folge dem Wal durch die Ringe.

### Was sich im Spiel gezeigt hat

Hinter dem Wal wechseln Himmel und Boden schnell die Farbe. Ein ruhiger, dunkler Grund hält Strecke und Höhe lesbar. Schmale Ansichten lassen der dritten Angabe eine eigene Zeile.

Warme Lichtkanten zeichnen die Dünen nach. Die Kontur der entfernten Hügel behält eine begrenzte Strichbreite. Die Papierstruktur ist an die Bildbreite angepasst.

### Wiederholbare Prüfung

Prüfe das Querformat auch mit eingeblendeter Safari-Leiste. Bei 852 × 283 Pixeln bleiben links und rechts je 59 Pixel und unten 20 Pixel für den Geräterand frei. Kontrolliere die Bildschirme in beiden Drehrichtungen.

Drehe das Gerät nach dem Start. Prüfe, dass der Spielhinweis und im Duell die Anzeige für den zweiten Platz die Steuerung frei lassen.

Hinter dem Wal durch einen Ring gleiten. Beim Helligkeitswechsel die Höhe ablesen und bis zum Ende der Reise steuern.

Mit eingerichteter Testumgebung laufen `npm test`, `npm run test:browser`, `npm run test:online`. Für die letzte Prüfung brauchen die beiden Browser eine Netzverbindung. Die [Architektur](docs/ARCHITEKTUR.md) nennt die verwendeten Bausteine und die Grenzen der Prüfung.

### Bildvergleich

Bild 6 von 12, Spielschritt 3775 im selben Ablauf. [Spielszene als GIF ansehen](bilder/spiel.gif).

| Vorher | Nachher |
| --- | --- |
| ![Dünenlied vor der Änderung](bilder/steuerung-vorher.jpg) | ![Dünenlied nach der Änderung](bilder/steuerung-nachher.jpg) |
