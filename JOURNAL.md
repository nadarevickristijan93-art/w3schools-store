# Journal

<!--
Vorlage für das Journal der Projektarbeit Webtechnologien.
Kopiere sie im Terminal nach JOURNAL.md: cp JOURNAL_VORLAGE.md JOURNAL.md
Ersetze in JOURNAL.md die Platzhalter in <spitzen Klammern> und lösche Überschriften, die Ihr nicht braucht.
Lösche einen Kommentar wie diesen, sobald Du den Abschnitt darunter geschrieben hast.
Allein: «Wie ich Git einsetze» statt «Wie wir Git einsetzen».
-->

## Ziele

<!-- Jede Person schreibt unter ihren Vornamen 1–2 Sätze: Was will ich in der Projektarbeit lernen oder erreichen? -->

### Kristijan Nadarevic (nadarevickristijan93-art)
- Ich möchte verstehen, wie Angular Daten über eine REST-API lädt und im Browser anzeigt.
- Ich möchte üben, wie wir zu dritt mit GitHub am gleichen Projekt arbeiten.

### Blendi Tahiri
- Ich möchte lernen, wie man mit Angular eine Benutzeroberfläche entwickelt und Daten aus einer REST-API einbindet.
- Ich möchte meine Kenntnisse in GitHub vertiefen, insbesondere das Arbeiten mit Branches und das Zusammenführen von Änderungen im Team.

### Soner Gözükara  (SonerGzk)
- Ich möchte besser verstehen, wie Angular funktioniert und wie Daten aus einer REST-API auf einer Webseite dargestellt werden.
- Ich möchte sicherer im Umgang mit GitHub werden und lernen, wie man gemeinsam im Team ein Webprojekt entwickelt.

## Konzept

<!-- 1–2 Sätze: Was kann Eure Anwendung am Ende zusätzlich, und mit welchen Entities (z. B. categories, customers)? Die fertigen Use Cases beschreibt Ihr in README.md. -->

## Vorgehen

<!-- 1–2 Sätze: In welcher Reihenfolge baut Ihr die Use Cases, und wer übernimmt welchen? -->

### Wie wir Git einsetzen

Wir erstellen pro Use Case einen Branch `feature/<beschreibung>` aus dem `main` unseres Forks. Der Autor eröffnet einen Pull Request gegen `main`; ein anderes Gruppenmitglied reviewt und mergt ihn, anschliessend holen alle den neuen Stand mit `git pull`.

## Einträge

<!-- Nach jeder Arbeitssitzung ein Eintrag unter Deinem Vornamen, der neueste oben. Habt Ihr zusammen gearbeitet, schreibt eine Person den Eintrag und nennt alle Beteiligten. -->

### Kristijan Nadarevic

**28.11.2026**

- Gemacht: Ich habe den GitHub-Fork erstellt, Leandro eingeladen und den Fork mit meinem Projektordner in Ubuntu verbunden.
- Gut gelaufen: Der Abgleich mit GitHub hat funktioniert. Die Journalvorlage wurde heruntergeladen.
- Nicht so gut gelaufen: Ich habe die Journalvorlage zuerst im VS-Code-Fenster der HTML-Übung gesucht. Sie lag im Projektordner `w3schools-store`.

**02.12.2026**

- Gemacht: Ich habe mein Projektjournal ergänzt und auf GitHub hochgeladen.
- Gut gelaufen: Der Commit war erfolgreich und das Journal ist im gemeinsamen Fork sichtbar.
- Nicht so gut gelaufen: Beim ersten Upload ist die Anmeldung fehlgeschlagen. Danach hat der Upload funktioniert.

### Blendi Tahiri

**06.12.2026**

- Gemacht: Ich habe Git eingerichtet und das gemeinsame Repository geklont. Den Use Case «Kunden anzeigen» (`GET /customers`) habe ich nach dem Produktbeispiel in das Projekt integriert und im Branch `feature/kunden-anzeigen` committet. Der Beitrag umfasst Datenmodell, Service, Angular-Seite, Navigation, Tests und README-Dokumentation.
- Gut gelaufen: Die Kundenfelder konnten mit dem Schema der w3schools-Datenbank abgeglichen werden. Die Seite verwendet den vorhandenen API-Proxy und benötigt keine Änderung am Backend. In der separaten Prüfumgebung waren alle 21 automatisierten Tests und der Angular-Build erfolgreich.
- Nicht so gut gelaufen: Der erste Push war aufgrund einer durch Gruppenrichtlinie blockierten Git-Shell nicht möglich. Anschliessend konnte ich den Branch erfolgreich auf GitHub veröffentlichen. Den Live-GET und die Barrierefreiheitsprüfung in Firefox muss ich in meiner Kurs-VM nachholen.

**02.12.2026**

- Gemacht: Ich habe meine persönlichen Lernziele im Projektjournal erfasst und die Änderungen auf GitHub hochgeladen.
- Gut gelaufen: Meine Änderungen wurden erfolgreich übernommen und sind im gemeinsamen Repository sichtbar.
- Nicht so gut gelaufen: Der Ablauf mit Commit und Push hat nicht geklappt, hat anschliessend aber funktioniert.

### Soner Gözükara

- Gemacht: Ich habe mich mit dem gemeinsamen Projekt auf GitHub beschäftigt und meine persönlichen Lernziele im Journal formuliert.
- Gut gelaufen: Ich konnte mich im Projekt zurechtfinden und meine Ziele definieren.
- Nicht so gut gelaufen: Beim Umgang mit GitHub fehlt mir noch etwas Übung, weshalb ich mich damit weiter beschäftigen möchte.
