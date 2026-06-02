[🇬🇧 English](./README.md) | [🇪🇸 Español](./README.es.md) | [🇩🇪 Deutsch](./README.de.md) | [🇷🇺 Русский](./README.ru.md)

# 🏥 TriageAI - Intelligentes medizinisches Triage- und Aufnahmeportal

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT_3.5-412991?style=for-the-badge&logo=openai&logoColor=white)

TriageAI ist eine Fullstack-Webplattform, die entwickelt wurde, um Notaufnahmen zu revolutionieren. Sie ermöglicht es Patienten, ihre Symptome über eine benutzerfreundliche Kiosk-Oberfläche zu registrieren, während eine Künstliche Intelligenz die medizinische Dringlichkeit anhand des Manchester-Triage-Systems automatisch klassifiziert und die Ergebnisse in Echtzeit auf einem geschützten medizinischen Dashboard anzeigt.

---

## 🚀 Das Problem und die Lösung

**Das Problem:** In Notaufnahmen kommt es häufig zu Engpässen. Die manuelle Triage kostet wertvolle Zeit des medizinischen Personals, und in Spitzenzeiten können kritische Patienten im Wartezimmer unbemerkt bleiben.

**Die Lösung:** TriageAI automatisiert den ersten Kontaktpunkt.
1. Der Patient füllt ein dynamisches Formular aus, das basierend auf seinen anfänglichen Symptomen Schlüsselfragen (Anamnese) stellt.
2. Ein hybrider Algorithmus (OpenAI + Fallback-Logik) stuft den Patienten in ein Triage-Level (1 bis 5) ein.
3. Ärzte sehen das Dashboard, das in Echtzeit aktualisiert wird, und priorisieren automatisch lebensbedrohliche Patienten (Level 1 und 2).

---

## ✨ Hauptmerkmale

### Für den Patienten (`/admision`)
- **Dynamische Anamnese:** Das Formular passt sich in Echtzeit an. Wenn der Patient "Brustschmerzen" eingibt, fragt das System automatisch nach Ausstrahlung in den linken Arm oder Atemnot.
- **Robuste Validierung:** Formulare sind mit `React Hook Form` und `Zod` geschützt, um fehlerhafte Daten zu vermeiden.
- **Modernes UX/UI:** Sauberes Schritt-für-Schritt-Wizard-Design mit TailwindCSS, um den Patienten nicht zu überfordern.
- **Mehrsprachige Unterstützung:** Die Web-App unterstützt Englisch, Spanisch, Deutsch und Russisch.

### Für den Arzt (`/dashboard`)
- **KI-Klassifizierung:** Integration der OpenAI-API zur Analyse von Symptomen und zur medizinischen Begründung des zugewiesenen Triage-Levels.
- **Echtzeit-Updates:** Verwendet `SWR`, um die Warteliste synchronisiert zu halten, ohne die Seite neu zu laden.
- **Klinische Akte (Modal):** Detaillierte Ansicht der Antworten des Patienten und der genauen Wartezeit.
- **Sicherheit (NextAuth):** Geschütztes Dashboard. Nur autorisiertes Personal mit gültigen Anmeldeinformationen hat Zugriff auf Patienteninformationen.

---

## 🛠️ Technische Architektur

Dieses Projekt ist als Monolith mit dem **Next.js App Router** aufgebaut, was *End-to-End Ownership* und die Anwendung von Clean-Code-Prinzipien demonstriert:

- **Frontend:** React, TailwindCSS, Lucide Icons, Sonner (Toasts).
- **Backend:** Next.js API-Routen (`/api/patients`).
- **Datenbank:** MongoDB (Mongoose) mit streng typisierten Modellen.
- **Authentifizierung:** NextAuth.js (JWT).
- **KI:** OpenAI SDK.
- **Struktur:** Klare Trennung von Verantwortlichkeiten (`src/components`, `src/services`, `src/types`, `src/lib`).

---

## ⚙️ So führen Sie das Projekt lokal aus

Befolgen Sie diese Schritte, um die Anwendung in Ihrer lokalen Umgebung bereitzustellen:

### 1. Klonen Sie das Repository
```bash
git clone https://github.com/DEIN_BENUTZERNAME/triage-portal.git
cd triage-portal
```

### 2. Abhängigkeiten installieren
```bash
npm install
```

### 3. Umgebungsvariablen konfigurieren
Erstellen Sie eine `.env.local` Datei im Stammverzeichnis des Projekts und fügen Sie die folgenden Variablen hinzu:

```env
# Verbindung zu Ihrem MongoDB Atlas oder lokalen Cluster
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/triage_portal_db?retryWrites=true&w=majority

# Geheimer Schlüssel für NextAuth (Sie können einen zufälligen generieren)
NEXTAUTH_SECRET=dein_super_geheimer_schluessel_hier_12345
NEXTAUTH_URL=http://localhost:3000

# OpenAI-Schlüssel für intelligente Triage-Klassifizierung
OPENAI_API_KEY=sk-dein_openai_schluessel_hier
```

### 4. Starten Sie den Entwicklungsserver
```bash
npm run dev
```

### 5. Navigieren Sie in der App
- **Aufnahmeportal (Patienten):** [http://localhost:3000/admision](http://localhost:3000/admision)
- **Medizinisches Dashboard (Ärzte):** [http://localhost:3000/dashboard](http://localhost:3000/dashboard)
  - *Test-Anmeldeinformationen:* Benutzer: `medico` / Passwort: `triaje123`

---

## 👨‍💻 Über den Autor

Mit ❤️ entwickelt und darauf fokussiert, reale Probleme im Bereich Digital Health (HealthTech) zu lösen. Offen für Feedback, Beiträge und Jobmöglichkeiten.
