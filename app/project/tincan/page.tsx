import type { Metadata } from "next";
import { EntryHero } from "@/components/entry/entry-hero";
import { EntryNav } from "@/components/entry/entry-nav";
import { GallerySection } from "@/components/entry/gallery-section";
import { FactSheet, ProseSection } from "@/components/entry/prose-section";
import { ProjectArchitecture } from "@/components/project/project-architecture";
import { ProjectDecisions } from "@/components/project/project-decisions";
import { ProjectFeatures } from "@/components/project/project-features";
import { ProjectHistory } from "@/components/project/project-history";
import { ProjectProcess } from "@/components/project/project-process";
import { ProjectScreens } from "@/components/project/project-screens";
import { ProjectShowcase } from "@/components/project/project-showcase";
import { ProjectTechStack } from "@/components/project/project-tech-stack";
import { BulletList } from "@/components/ui/bullet-list";
import { Container } from "@/components/ui/container";
import { QuoteBlock } from "@/components/ui/quote-block";
import { Section } from "@/components/ui/section";
import { SectionHeader } from "@/components/ui/section-header";
import { entryMetadata } from "@/lib/entry";
import { TINCAN_IMG as IMG, tincan } from "@/lib/projects/tincan";
import { PageTransition } from "@/components/motion/page-transition";

export const metadata: Metadata = entryMetadata(tincan);

export default function TinCanPage() {
  return (
    <PageTransition>
      <main className="min-h-screen bg-background">
        <EntryHero entry={tincan} />

        <ProjectShowcase
          {...tincan.showcase}
          morphSlug={tincan.slug}
          url="localhost:5173/channels/lounge"
          caption="Voice-Channel mit Bildschirmübertragung, Ende-zu-Ende-verschlüsselt. Aufgenommen auf einer frischen Testinstanz mit Demo-Daten."
        />

        <ProseSection
          title="Das Projekt"
          paragraphs={[
            "Tin Can ist ein Chat-Server, den man selbst betreibt: Text-Channels, Voice-Channels, Kamera und Bildschirmübertragung, alles im Browser. Gedacht für eine Gruppe von Leuten, die sich kennen – Freundeskreis, Verein, kleines Team oder Gaming-Community. Man installiert es mit Docker auf einem eigenen Server, verschickt einen Einladungslink, und alle nutzen es als normalen Browser-Tab oder als installierte Web-App.",
            "Die Motivation war simpel: Nachrichten, Dateien und Gesprächsdaten sollen auf einem Server liegen, den man selbst kontrolliert – und der Betreiber entscheidet, wer dabei ist und wer was darf. Tin Can versucht nicht, Discord in Discords Größenordnung zu ersetzen, sondern ein paar Dutzend Leute gleichzeitig sauber zu bedienen, betrieben von einer Person mit einem Linux-Server.",
            "Das Projekt läuft produktiv auf meinem eigenen Server mit meinem Freundeskreis. Es ist freie Software unter AGPL-3.0, mit Release-Pipeline, automatischem Deployment und Dokumentation für andere Betreiber.",
          ]}
          aside={
            <FactSheet
              facts={[
                {
                  label: "Rolle",
                  value: "Konzept, Architektur, Produktentscheidungen, Betrieb",
                },
                { label: "Zeitraum", value: "27.10. – 16.11.2026" },
                { label: "Releases", value: "14 (v1.0.0 bis v2.1.0)" },
                { label: "Plattform", value: "Browser & installierbare PWA" },
                { label: "Deployment", value: "Docker Compose, Caddy, eigener VPS" },
                { label: "Lizenz", value: "AGPL-3.0-or-later" },
              ]}
            />
          }
        />

        <ProjectFeatures
          title="Was es kann"
          features={[
            {
              title: "Text-Chat",
              description:
                "Channels, Formatierung, Erwähnungen, Antworten, Pins, Volltextsuche (SQLite FTS5), Datei-Uploads bis 4 GiB und Link-Vorschauen hinter einem SSRF-sicheren Fetcher.",
            },
            {
              title: "Voice, Kamera, Screen-Share",
              description:
                "Voice-Channels über LiveKit, Push-to-Talk, Rauschunterdrückung mit RNNoise oder DeepFilterNet 3, Bildschirmübertragung bis 4K/60 fps mit Opt-in für Zuschauer.",
            },
            {
              title: "Ende-zu-Ende-Verschlüsselung",
              description:
                "Anrufe sind standardmäßig verschlüsselt, der Media-Server kann nicht mithören. Ehrlich dokumentiert: Der Betreiber könnte es, weil die Schlüssel vom Server-Secret abgeleitet sind.",
            },
            {
              title: "Rollen & Moderation",
              description:
                "Rollen mit Rechten pro Channel, Timeout, Server-Mute, Verschieben, Kick, Bann und ein Audit-Log. Die Rechte-Engine ist eine reine Funktion mit eigener Testmatrix.",
            },
            {
              title: "Betrieb",
              description:
                "tincan init schreibt Konfiguration und Secrets, tincan doctor prüft DNS, HTTPS, Ports und Backups. Verschlüsselte, geplante Backups mit Restore-Drill, Metriken und Grafana.",
            },
            {
              title: "Web-App statt Desktop-App",
              description:
                "Installierbar als PWA mit Web Push, Update-Erkennung, sieben Themes in Hell und Dunkel und einem optionalen Rust-Helfer für App-Audio unter Linux.",
            },
          ]}
          stats={[
            { label: "Commits", value: "210" },
            { label: "Releases", value: "14" },
            { label: "Zeilen TypeScript", value: "~60k" },
            { label: "Testdateien", value: "68" },
          ]}
        />

        <ProjectArchitecture
          label="01 / Architektur"
          title="Drei Ebenen, die unabhängig ausfallen"
          intro="Ein modularer Monolith in TypeScript, daneben LiveKit als Media-Server. Der App-Server fasst nie Audio oder Video an: Er prüft Rechte und gibt dem Client ein kurzlebiges Token, die Medien laufen direkt zwischen Browser und LiveKit."
          planes={[
            {
              name: "Control",
              carries: "Login, REST-API, Rechte, Token-Ausgabe",
              path: [
                { name: "Browser", detail: "React-PWA" },
                { name: "Caddy", detail: "TLS, Proxy" },
                { name: "App-Server", detail: "Node, Fastify" },
                { name: "SQLite", detail: "Kysely, WAL" },
              ],
              failure:
                "Kein Login, kein Beitritt – laufende Anrufe gehen weiter.",
            },
            {
              name: "Realtime",
              carries: "Nachrichten, Präsenz, Tippen, Statusevents",
              path: [
                { name: "Browser" },
                { name: "WebSocket-Gateway", detail: "Opcodes, Resume" },
                { name: "Module", detail: "Event-Bus, Outbox" },
              ],
              failure: "Text ist kurz veraltet – Voice bleibt unberührt.",
            },
            {
              name: "Media",
              carries: "Audio, Video, Bildschirm",
              path: [
                { name: "Browser", detail: "WebRTC, E2EE" },
                { name: "LiveKit", detail: "SFU, TURN" },
                { name: "Browser" },
              ],
              failure: "Anrufe brechen ab – Text funktioniert weiter.",
            },
          ]}
          note="Features sind interne Module mit Manifest und lassen sich per Konfiguration abschalten. Module dürfen sich nicht gegenseitig importieren – sie reden über einen Event-Bus und gemeinsame Ports. Austauschbar sind nur Datenbank, Storage, Pub/Sub und Auth, jeweils mit einer Contract-Testsuite, die jeder Adapter bestehen muss."
        />

        <ProjectTechStack
          label="02 / Tech Stack"
          title="Womit es gebaut ist"
          intro="TypeScript von Server bis Client, damit Typen und Zod-Schemas geteilt werden. Für jede Schicht ein bewusst gewähltes Werkzeug."
          groups={[
            {
              title: "Frontend",
              items: [
                {
                  name: "React 19 + Vite",
                  note: "Single-Page-App, als PWA installierbar, mit Service Worker für Push und Updates.",
                },
                {
                  name: "Zustand",
                  note: "Schlanke Stores für Session, Voice-Status und Darstellung.",
                },
                {
                  name: "Tailwind CSS 4",
                  note: "Design-Tokens aus TypeScript generiert, sieben Themes per data-Attribut.",
                },
                {
                  name: "Radix UI",
                  note: "Zugängliche Dialoge und Menüs als Basis.",
                },
              ],
            },
            {
              title: "Backend",
              items: [
                {
                  name: "Node.js 24 + Fastify 5",
                  note: "Schema-validierte Routen inkl. Antworten, WebSocket mit Frame-Limit.",
                },
                {
                  name: "Zod 4",
                  note: "Ein Schema für Validierung, Typen und OpenAPI – geteilt mit dem Client.",
                },
                {
                  name: "Kysely + better-sqlite3",
                  note: "Typisierte Queries, Migrationen pro Modul, FTS5-Suche in einem Worker-Thread.",
                },
                {
                  name: "sharp, argon2id, pino",
                  note: "Thumbnails, Passwort-Hashing und strukturierte Logs mit Redaction.",
                },
              ],
            },
            {
              title: "Echtzeit & Medien",
              items: [
                {
                  name: "LiveKit",
                  note: "Selective Forwarding Unit mit Simulcast, Dynacast, TURN und E2EE.",
                },
                {
                  name: "Eigenes WebSocket-Protokoll",
                  note: "Opcodes, Sequenznummern und Resume nach Verbindungsabbruch.",
                },
                {
                  name: "RNNoise & DeepFilterNet 3",
                  note: "Rauschunterdrückung im Browser, DeepFilterNet als WebAssembly vom eigenen Server.",
                },
                {
                  name: "Rust (Tokio, Axum)",
                  note: "Optionaler PipeWire-Helfer, um einzelne Linux-Apps in Stereo zu teilen.",
                },
              ],
            },
            {
              title: "Infrastruktur",
              items: [
                {
                  name: "Docker Compose",
                  note: "App, Web, LiveKit, Caddy und optional Backup- und Monitoring-Profile.",
                },
                {
                  name: "Caddy",
                  note: "Automatische Zertifikate, Reverse Proxy, CSP.",
                },
                {
                  name: "Prometheus & Grafana",
                  note: "Metriken und fertige Dashboards als optionales Profil.",
                },
              ],
            },
            {
              title: "Qualität",
              items: [
                {
                  name: "Vitest + Testing Library",
                  note: "Unit-, Contract-, Matrix- und Web-Tests, inklusive Rechte-Eskalationstests.",
                },
                {
                  name: "Medien-Test mit Playwright",
                  note: "Echter LiveKit und drei Headless-Chromium-Clients mit Fake-Geräten.",
                },
                {
                  name: "Load- & Soak-Skripte",
                  note: "500 WebSockets, 20 000 Zustellungen pro Sekunde, Upload-Speicherbudget.",
                },
              ],
            },
            {
              title: "Delivery",
              items: [
                {
                  name: "GitHub Actions",
                  note: "PR-Checks, CodeQL, nächtlicher Medientest, Clean-Install-Test.",
                },
                {
                  name: "Release-Pipeline",
                  note: "Multi-Arch-Images auf GHCR mit SBOM, Checksummen und Provenance.",
                },
                {
                  name: "Auto-Deploy",
                  note: "Per eingeschränktem SSH-Key, mit Backup vorher und Rollback bei Fehlschlag.",
                },
              ],
            },
          ]}
        />

        <ProjectDecisions
          label="03 / Entscheidungen"
          title="Erst messen, dann entscheiden"
          intro="Die riskantesten Fragen wurden vor der ersten Zeile Produktcode mit kleinen Spikes beantwortet. Jede Entscheidung ist als Architecture Decision Record festgehalten – mit Optionen, Messwerten und Konsequenzen."
          decisions={[
            {
              id: "ADR-005 · Spike T1",
              question: "Welches HTTP-Framework?",
              options: [{ name: "Fastify", chosen: true }, { name: "Hono" }],
              findings: [
                "Beide mit denselben Zod-Schemas und demselben Gateway-Code gebaut.",
                "Fastify validiert auch Antworten: Ein internes Feld wurde automatisch entfernt, Hono hätte es ausgeliefert.",
                "Fastify reicht das Frame-Limit an ws weiter – bei Hono wurde ein 20-MiB-Frame gepuffert und verarbeitet.",
                "Hono ist leichter (10 statt 70 Pakete), aber Sicherheit ohne Code pro Handler hat gewonnen.",
              ],
              metrics: [
                {
                  label: "Validierter POST",
                  better: "higher",
                  values: [
                    {
                      name: "Fastify",
                      value: 16.1,
                      display: "16,1k req/s",
                      highlight: true,
                    },
                    { name: "Hono", value: 8.4, display: "8,4k req/s" },
                  ],
                },
              ],
              outcome:
                "Fastify – Schutz vor Datenlecks und Speichermissbrauch ohne Zusatzcode.",
            },
            {
              id: "ADR-007 · Spike D5",
              question: "Welcher Query-Builder auf SQLite?",
              options: [{ name: "Kysely", chosen: true }, { name: "Drizzle" }],
              findings: [
                "300 parallele Requests mit Awaits in Transaktionen und 25 % Rollbacks: Bei Kysely nichts verschränkt, nichts verloren.",
                "Drizzle-Transaktionen auf better-sqlite3 sind nur synchron – eine async-Callback committete vor dem ersten Await.",
                "Kysely hält auch FTS5-Queries typisiert und braucht keinen Codegen-Schritt.",
              ],
              metrics: [
                {
                  label: "Point-Query ohne Statement-Cache",
                  better: "lower",
                  values: [
                    {
                      name: "Kysely",
                      value: 41.5,
                      display: "41,5 µs",
                      highlight: true,
                    },
                    { name: "Drizzle", value: 66.6, display: "66,6 µs" },
                  ],
                },
              ],
              outcome:
                "Kysely, mit Mutex, begin immediate und einem Guard gegen Deadlocks.",
            },
            {
              id: "ADR-001/002",
              question: "Wie fließen Audio und Video?",
              options: [
                { name: "SFU (LiveKit)", chosen: true },
                { name: "Mesh P2P" },
                { name: "MCU" },
              ],
              findings: [
                "Mesh: Der Upload wächst mit jedem Zuschauer. MCU: Der Server mischt – teuer und mit Latenz.",
                "Eine SFU leitet Streams nur weiter und dekodiert nie. Erst das macht Ende-zu-Ende-Verschlüsselung möglich.",
                "Bewusst keine Abstraktionsschicht über LiveKit – voller Zugriff auf Simulcast, E2EE und Webhooks.",
              ],
              outcome:
                "LiveKit als SFU. Kostentreiber ist Bandbreite, nicht CPU.",
            },
            {
              id: "Roadmap M6",
              question: "Braucht es eine Desktop-App?",
              options: [
                { name: "Installierbare Web-App", chosen: true },
                { name: "Electron" },
              ],
              findings: [
                "Electron war fertig geplant: Shell, Tray, globale Shortcuts, Signing und Auto-Update.",
                "Nach M5 bewertet: Die PWA hat eigenes Fenster, Icon und Push – der Rest wäre Wartungslast für wenige Features.",
                "Was dabei verloren geht, ist dokumentiert: globales Push-to-Talk und System-Audio auf jedem OS.",
              ],
              outcome:
                "Electron gestrichen, die Lücke beim Linux-Audio später mit einem kleinen Rust-Helfer geschlossen.",
            },
          ]}
        />

        <ProjectProcess
          label="04 / Prozess"
          title="Wie es entstanden ist"
          intro="Geplant war die Arbeit eines Vollzeit-Entwicklers über fünf bis acht Monate. Version 1.0 stand nach vier Tagen – weil ich Planung, Entscheidungen und Qualitätssicherung selbst verantwortet und die Umsetzung mit KI-Coding-Agenten parallelisiert habe."
          steps={[
            {
              title: "Design zuerst",
              description:
                "Vor dem ersten Code: 23 Design-Dokumente von Vision und Anforderungen über Datenmodell, Protokoll und Bedrohungsmodell bis zur Roadmap. Dazu Wireframes und ein Styleguide, die ich Punkt für Punkt freigegeben habe.",
              tags: ["ADRs", "C4", "Wireframes"],
            },
            {
              title: "Spikes vor Festlegungen",
              description:
                "Wo eine Wahl teuer zu ändern ist, entschied ein Experiment: Framework, Query-Builder, SQLite unter Last. Die Rohdaten liegen im Repo, die Entscheidung steht im ADR.",
              tags: ["Fastify vs Hono", "Kysely vs Drizzle"],
            },
            {
              title: "Vertikale Milestones",
              description:
                "M1 Gerüst, M2 Text, M3 Voice, M4 Video, M5 Härtung – jeder Milestone endet mit etwas Benutzbarem und wurde auf einem echten VPS abgenommen, bevor der nächste begann.",
              tags: ["Dogfooding", "QA-Checklisten"],
            },
            {
              title: "Agenten implementieren, ich entscheide",
              description:
                "Die Umsetzung lief in Feature-Branches mit KI-Coding-Agenten. Meine Rolle: Ziele und Grenzen setzen, Vorschläge annehmen oder verwerfen, reviewen und auf dem eigenen Server testen. Jede Entscheidung ist im Repo als „von mir entschieden“ oder „Vorschlag“ markiert.",
              tags: ["Claude Code", "Pull Requests", "Review"],
            },
            {
              title: "Qualität als Gate, nicht als Nachgedanke",
              description:
                "Jeder PR durchläuft Typecheck, Lint, Lizenz- und Secret-Scan, Unit-, Contract- und Web-Tests, Build und einen Boot-Test des fertigen Servers. Änderungen an Voice lösen den Medientest mit echtem LiveKit aus.",
              tags: ["CI", "CodeQL", "DCO"],
            },
            {
              title: "Ehrlich releasen",
              description:
                "Statt einer Beta kam 1.0 mit einer Liste dessen, was nicht bewiesen ist: kein Safari, kein Handy, keine fremde Installation. Danach Semantic Versioning, Changelog für Betreiber und Deployment auf Knopfdruck.",
              tags: ["SemVer", "Keep a Changelog"],
            },
          ]}
          quote={{
            text: "1.0 means feature-complete for the scope of docs 01 and 17 and stable for the author's own use, not battle-tested by outsiders.",
            author: "— Release-Entscheidung zu v1.0, docs/17",
          }}
        />

        <ProjectHistory
          label="05 / Historie"
          title="Von der Idee zu v2.1"
          intro="Drei Wochen, nachvollziehbar in der Git-Historie: jede Phase mit Datum, jedes Release mit Changelog."
          entries={[
            {
              date: "27.–28.10.",
              kind: "plan",
              title: "Design-Review und Freigabe",
              description:
                "Initialer Commit mit dem kompletten Doc-Set, Design-Review, Risiken und offene Punkte festgehalten. Wireframes und Styleguide freigegeben, Spikes D5 und T1 gemessen und entschieden.",
            },
            {
              date: "28.10.",
              kind: "build",
              title: "M1 · Gerüst",
              description:
                "Monorepo mit pnpm, Ports für DB, Storage, Pub/Sub und Auth samt Contract-Tests, Modul-Loader, Setup-Flow, CLI mit init und doctor, Dockerfile und CI.",
            },
            {
              date: "29.10.",
              kind: "build",
              title: "M2–M4 · Text, Voice, Video",
              description:
                "Rechte-Engine mit Autorisierungsmatrix, Nachrichten, Einladungen, Uploads und Volltextsuche. Danach LiveKit-Räume, Audio-Pipeline und Verbindungstest, schließlich Kamera, Screen-Share und Qualitätsstufen bis 4K. M1 und M2 auf einem echten VPS bestätigt.",
            },
            {
              date: "30.10.",
              kind: "release",
              title: "M5 · Härtung und erstes Release",
              versions: ["v1.0.0"],
              description:
                "E2EE, Moderation, Audit-Log, Rate-Limits, Security-Review, Load- und Soak-Tests, verschlüsselte Backups, PWA. Electron und Beta bewusst gestrichen, TURN-Relay verifiziert, automatisches Deployment eingerichtet.",
            },
            {
              date: "02.11.",
              kind: "release",
              title: "Feinschliff aus dem echten Einsatz",
              versions: ["v1.0.1–1.0.5", "v1.1.0"],
              description:
                "Offene Tabs überstehen Server-Updates, größenverstellbare Seitenleisten, Link-Vorschauen mit SSRF-Schutz und Allowlist, abspielbare Medien im Chat. Planung für „Watch Together“ als eigener Channel-Typ.",
            },
            {
              date: "12.–13.11.",
              kind: "release",
              title: "Benachrichtigungen, Codecs, Linux-Audio",
              versions: ["v1.2.0", "v1.3.0"],
              description:
                "Web Push über den Service Worker, synthetisierte Interface-Sounds, wählbare Video-Codecs bis AV1, ein Rust/PipeWire-Helfer für App-Audio unter Linux, ein GIF-Picker und „Anstupsen“.",
            },
            {
              date: "13.11.",
              kind: "incident",
              title: "Release startet nicht – Rollback greift",
              versions: ["v1.2.1"],
              description:
                "v1.2.0 scheiterte beim Start an einem Import der Web-Push-Bibliothek. Das Deploy-Skript erkannte den Fehler und rollte automatisch auf 1.1.1 zurück, ohne Datenverlust. Fix noch am selben Tag – und seitdem bootet jeder PR den gebauten Server, damit das nicht wieder durchrutscht.",
            },
            {
              date: "16.11.",
              kind: "release",
              title: "Neue Optik, neuronale Rauschunterdrückung, Themes",
              versions: ["v2.0.0", "v2.1.0"],
              description:
                "Komplett überarbeitete visuelle Sprache und Einstellungen, DeepFilterNet 3 als WebAssembly vom eigenen Server, sieben Themes, die nicht nur Farben, sondern die Form der Oberfläche ändern, und Link-Vorschauen für Einladungen in WhatsApp & Co.",
            },
          ]}
        />

        <ProjectScreens
          label="06 / Oberfläche"
          title="Ein Chat, der sich vertraut anfühlt"
          intro="Ruhige, warme Oberfläche mit Mono-Metadaten. Auf dem Handy wird aus drei Spalten eine – dieselbe App, keine separate Mobile-Version."
          desktop={{
            src: `${IMG}/text-chat.webp`,
            alt: "Tin Can Text-Channel #allgemein mit Unterhaltung, Antworten, Erwähnung und Mitgliederliste",
            width: 2400,
            height: 1440,
            url: "localhost:5173/channels/allgemein",
            caption: "Text-Channel mit Antworten, Erwähnung und Mitgliederliste.",
          }}
          mobile={{
            src: `${IMG}/mobile.webp`,
            alt: "Derselbe Text-Channel auf einem Smartphone",
            width: 780,
            height: 1688,
            caption: "Mobil im Browser",
          }}
        />

        <GallerySection
          label="07 / Themes"
          title="Sieben Themes, nicht nur sieben Farben"
          intro="Seit v2.1 ändert ein Theme Schrift, Ecken, Schatten und die Form der Panels – jeweils in Hell und Dunkel, Hochkontrast bleibt eigenständig."
          layout="grid"
          aspect="screen"
          variant="surface"
          photos={[
            {
              src: `${IMG}/theme-phosphor.webp`,
              width: 1200,
              height: 720,
              alt: "Theme Phosphor: grünes Terminal mit Scanlines",
              caption: "Phosphor · Dunkel",
            },
            {
              src: `${IMG}/theme-synthwave.webp`,
              width: 1200,
              height: 720,
              alt: "Theme Synthwave: Neonpink auf Indigo",
              caption: "Synthwave · Dunkel",
            },
            {
              src: `${IMG}/theme-broadsheet.webp`,
              width: 1200,
              height: 720,
              alt: "Theme Broadsheet: Zeitungslook mit Serifenschrift",
              caption: "Broadsheet · Hell",
            },
            {
              src: `${IMG}/theme-fjord.webp`,
              width: 1200,
              height: 720,
              alt: "Theme Fjord: kühles Blaugrau",
              caption: "Fjord · Hell",
            },
            {
              src: `${IMG}/theme-brutalist.webp`,
              width: 1200,
              height: 720,
              alt: "Theme Brutalist: dicke schwarze Linien und harte Schatten",
              caption: "Brutalist · Hell",
            },
            {
              src: `${IMG}/theme-marshmallow.webp`,
              width: 1200,
              height: 720,
              alt: "Theme Marshmallow: Pastell und runde Ecken",
              caption: "Marshmallow · Hell",
            },
          ]}
        />

        <GallerySection
          label="08 / Einstellungen"
          title="Details, die man im Alltag merkt"
          layout="grid"
          aspect="screen"
          photos={[
            {
              src: `${IMG}/settings-appearance.webp`,
              width: 2000,
              height: 1200,
              alt: "Einstellungen: Darstellung mit Theme-Auswahl als Bildkarten",
              caption: "Darstellung: Themes und Modus",
            },
            {
              src: `${IMG}/settings-voice.webp`,
              width: 2000,
              height: 1200,
              alt: "Einstellungen: Voice und Audio mit Geräten, Mikrofontest und Soundprofilen",
              caption: "Voice & Audio: Mikrofontest und Soundprofile",
            },
            {
              src: `${IMG}/login.webp`,
              width: 1600,
              height: 960,
              alt: "Login-Seite der Instanz Werkstatt mit Punktraster",
              caption: "Login mit dem Namen der eigenen Instanz",
            },
          ]}
        />

        <Section variant="surface">
          <Container className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            <div className="space-y-8">
              <SectionHeader label="09 / Learnings" title="Was ich mitnehme" />
              <ul className="space-y-6 leading-relaxed text-muted">
                <li>
                  <span className="font-medium text-foreground">
                    Gute Spezifikation ist der Hebel.
                  </span>{" "}
                  Mit KI-Agenten verschiebt sich die Arbeit vom Tippen zum
                  Entscheiden. Je klarer Design-Docs, Grenzen und
                  Abnahmekriterien, desto besser das Ergebnis – und desto
                  schneller fällt auf, wenn etwas nicht passt.
                </li>
                <li>
                  <span className="font-medium text-foreground">
                    Messen schlägt Meinung.
                  </span>{" "}
                  Die Spikes haben Probleme gezeigt, die in keiner Doku stehen –
                  etwa Transaktionen, die still im Autocommit landen.
                </li>
                <li>
                  <span className="font-medium text-foreground">
                    Weglassen ist eine Entscheidung.
                  </span>{" "}
                  Desktop-App und Beta zu streichen hat das Projekt fertigstellbar
                  gemacht. Was dabei fehlt, ist aufgeschrieben statt verschwiegen.
                </li>
                <li>
                  <span className="font-medium text-foreground">
                    Betrieb gehört zum Produkt.
                  </span>{" "}
                  Backups, Rollback und ein doctor-Befehl sind unspektakulär – bis
                  ein Release nicht startet und niemand etwas davon merkt.
                </li>
              </ul>
            </div>

            <div className="space-y-8">
              <SectionHeader
                label="Grenzen"
                title="Was noch nicht bewiesen ist"
              />
              <p className="leading-relaxed text-muted">
                Tin Can läuft bei mir und meinem Freundeskreis. Bewusst offen
                dokumentiert ist, was darüber hinaus noch nicht getestet wurde:
              </p>
              <BulletList
                className="space-y-3"
                items={[
                  "Safari und Smartphones für Voice und Kamera",
                  "Firefox für Video und verschlüsselte Anrufe",
                  "Ein Restore auf einer zweiten Maschine",
                  "Eine Installation durch jemand anderen als mich",
                  "SQLite only, ein App-Prozess – Postgres, Redis und S3 sind vorbereitet, aber nicht gebaut",
                ]}
              />
              <QuoteBlock
                quote="Expect rough edges on other people's servers, read the release notes before each upgrade, and keep backups."
                author="— README"
              />
            </div>
          </Container>
        </Section>

        <EntryNav entry={tincan} />
      </main>
    </PageTransition>
  );
}
