[🇬🇧 English](./README.md) | [🇪🇸 Español](./README.es.md) | [🇩🇪 Deutsch](./README.de.md) | [🇷🇺 Русский](./README.ru.md)

# 🏥 TriageAI - Smart Medical Triage & Admission Portal

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT_3.5-412991?style=for-the-badge&logo=openai&logoColor=white)

TriageAI is a Fullstack web platform designed to revolutionize emergency rooms. It allows patients to register their symptoms through a user-friendly kiosk interface, while Artificial Intelligence automatically classifies the medical urgency using the Manchester Triage System, displaying the results in real-time on a protected medical dashboard.

---

## 🚀 The Problem and The Solution

**The Problem:** Emergency rooms often suffer from bottlenecks. Manual triage consumes valuable medical staff time and, during peak hours, critical patients can go unnoticed in the waiting room.

**The Solution:** TriageAI automates the first point of contact.
1. The patient fills out a dynamic form that asks key questions (anamnesis) based on their initial symptoms.
2. A hybrid algorithm (OpenAI + Fallback Logic) classifies the patient into a Triage Level (1 to 5).
3. Doctors see the dashboard updated in real-time, automatically prioritizing patients with life-threatening conditions (Levels 1 and 2).

---

## ✨ Main Features

### For the Patient (`/admision`)
- **Dynamic Anamnesis:** The form adapts in real-time. If the patient types "chest pain", the system will automatically ask about radiation to the left arm or shortness of breath.
- **Robust Validation:** Forms are protected with `React Hook Form` and `Zod` to prevent corrupted data.
- **Modern UX/UI:** Clean step-by-step Wizard design using TailwindCSS to avoid overwhelming the patient.
- **Multilingual Support:** The web app supports English, Spanish, German, and Russian.

### For the Doctor (`/dashboard`)
- **AI Classification:** Integration with the OpenAI API to analyze symptoms and provide a medical justification for the assigned triage level.
- **Real-Time Updates:** Uses `SWR` to keep the waiting list synchronized without reloading the page.
- **Clinical Record (Modal):** Detailed view of the patient's answers and exact waiting time.
- **Security (NextAuth):** Protected dashboard. Only authorized personnel with valid credentials can access patient information.

---

## 🛠️ Technical Architecture

This project is built as a Monolith using **Next.js App Router**, demonstrating *End-to-End Ownership* and the application of Clean Code principles:

- **Frontend:** React, TailwindCSS, Lucide Icons, Sonner (Toasts).
- **Backend:** Next.js API Routes (`/api/patients`).
- **Database:** MongoDB (Mongoose) with strictly typed models.
- **Authentication:** NextAuth.js (JWT).
- **AI:** OpenAI SDK.
- **Structure:** Clear separation of concerns (`src/components`, `src/services`, `src/types`, `src/lib`).

---

## ⚙️ How to run the project locally

Follow these steps to deploy the application in your local environment:

### 1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/triage-portal.git
cd triage-portal
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure environment variables
Create a `.env.local` file in the root of the project and add the following variables:

```env
# Connection to your MongoDB Atlas or local cluster
MONGODB_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/triage_portal_db?retryWrites=true&w=majority

# Secret key for NextAuth (you can generate a random one)
NEXTAUTH_SECRET=your_super_secret_key_here_12345
NEXTAUTH_URL=http://localhost:3000

# OpenAI Key for smart triage classification
OPENAI_API_KEY=sk-your_openai_key_here
```

### 4. Start the development server
```bash
npm run dev
```

### 5. Navigate the app
- **Admission Portal (Patients):** [http://localhost:3000/admision](http://localhost:3000/admision)
- **Medical Dashboard (Doctors):** [http://localhost:3000/dashboard](http://localhost:3000/dashboard)
  - *Test Credentials:* User: `medico` / Password: `triaje123`

---

## 👨‍💻 About the Author

Developed with ❤️ and focused on solving real problems in the Digital Health (HealthTech) sector. Open to feedback, contributions, and job opportunities.
