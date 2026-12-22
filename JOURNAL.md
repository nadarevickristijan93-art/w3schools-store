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

Wir erweitern w3schools-store um Kategorien, Kunden und Bestellungen. Die Daten laden und speichern wir über die bestehende REST-API.

## Vorgehen

<!-- 1–2 Sätze: In welcher Reihenfolge baut Ihr die Use Cases, und wer übernimmt welchen? -->

Zuerst setzen Kristijan und Soner «Kategorien anzeigen» um. Kristijan baut die Seite und Navigation, Soner den Service für den Datenabruf. Parallel übernimmt Blendi «Kategorie erstellen».

### Wie wir Git einsetzen

Wir erstellen pro Use Case einen Branch `feature/<beschreibung>` aus dem `main` unseres Forks. Der Autor eröffnet einen Pull Request gegen `main`; ein anderes Gruppenmitglied reviewt und mergt ihn, anschliessend holen alle den neuen Stand mit `git pull`.

Wir erstellen für jeden Use Case einen eigenen Branch mit einem Namen wie `feature/kategorien-anzeigen` oder `feature/kategorie-erstellen` und öffnen dafür einen Pull Request. Blendi prüft «Kategorien anzeigen»,
und Kristijan oder Soner prüft «Kategorie erstellen».

## Einträge

###  Kristijan Nadarevic

**22.12.2026**

- Ich habe den Abruf über `GET /api/categories` ergänzt und die `CategoryList` mit dem `CategoryService` verbunden.
- In Firefox habe ich geprüft, dass die Kategorienseite Namen und Beschreibungen aus der REST-API anzeigt.
- Die Ubuntu-VM hing während der Paketinstallation. Beim zweiten Versuch lief `npm ci` erfolgreich durch.
- Ich habe Blendis Pull Request #1 «Kunden anzeigen» in den Hauptbranch `main` gemergt.
**Nicht so gut gelaufen:** Beim Installieren der Angular-Pakete ist meine Ubuntu-VM eingefroren. Ich musste `npm ci` erneut ausführen. Später hing die VM nochmals, wodurch sich der Push meines Codes auf GitHub verzögert hat.

**06.12.2026**

**Beteiligt:** Kristijan Nadarevic, Soner Gözükara und Blendi Tahiri

- **Gemacht:** Wir haben zu dritt am Projekt gearbeitet. Gemeinsam haben
  wir den Kategorienabruf in Firefox geprüft und die nächsten Aufgaben
  verteilt. Kristijan hat das Datenmodell, die Kategorienseite, die Route
  und den Menülink erstellt. Soner hat den gemeinsamen Branch in seiner
  Ubuntu-VM geöffnet und übernimmt den `CategoryService`. Blendi übernimmt
  die Funktion «Kategorie erstellen» auf einem eigenen Branch.
- **Gut gelaufen:** Wir konnten die Kategorien als JSON abrufen und die
  neue Seite über den Menülink öffnen. Kristijan hat die Seite und die
  Navigation auf `feature/kategorien-anzeigen` gepusht (Commit `15d6233`).
- **Nicht so gut gelaufen:** Beim Einrichten war bei Soner zuerst der
  Datenbankordner geöffnet. Das Angular-Projekt hat er danach aus unserem
  gemeinsamen Fork geklont und in VS Code geöffnet.


**02.12.2026**

- Gemacht: Ich habe mein Projektjournal ergänzt und auf GitHub hochgeladen.
- Gut gelaufen: Der Commit war erfolgreich und das Journal ist im gemeinsamen Fork sichtbar.
- Nicht so gut gelaufen: Beim ersten Upload ist die Anmeldung fehlgeschlagen. Danach hat der Upload funktioniert.****

**28.11.2026**

- Gemacht: Ich habe den GitHub-Fork erstellt, Leandro eingeladen und den Fork mit meinem Projektordner in Ubuntu verbunden.
- Gut gelaufen: Der Abgleich mit GitHub hat funktioniert. Die Journalvorlage wurde heruntergeladen.
- Nicht so gut gelaufen: Ich habe die Journalvorlage zuerst im VS-Code-Fenster der HTML-Übung gesucht. Sie lag im Projektordner `w3schools-store`.
  
### Blendi Tahiri

**22.12.2026**
- Pull Request von Kristjan geprüft und gemergt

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
