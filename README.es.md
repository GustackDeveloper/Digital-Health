[🇬🇧 English](./README.md) | [🇪🇸 Español](./README.es.md) | [🇩🇪 Deutsch](./README.de.md) | [🇷🇺 Русский](./README.ru.md)

# 🏥 TriageAI - Portal de Admisión y Triaje Médico Inteligente

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue?style=for-the-badge&logo=typescript)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![OpenAI](https://img.shields.io/badge/OpenAI-GPT_3.5-412991?style=for-the-badge&logo=openai&logoColor=white)

TriageAI es una plataforma web Fullstack diseñada para revolucionar las salas de urgencias. Permite a los pacientes registrar sus síntomas a través de una interfaz amigable (tipo kiosco), mientras una Inteligencia Artificial clasifica automáticamente la urgencia médica utilizando el Sistema Manchester, mostrando los resultados en tiempo real en un panel médico protegido.

---

## 🚀 El Problema y La Solución

**El Problema:** Las salas de emergencia suelen sufrir de cuellos de botella. El triaje manual consume tiempo valioso del personal médico y, en momentos de alta demanda, los pacientes críticos pueden pasar desapercibidos en la sala de espera.

**La Solución:** TriageAI automatiza el primer punto de contacto. 
1. El paciente llena un formulario dinámico que hace preguntas clave (anamnesis) basadas en sus síntomas iniciales.
2. Un algoritmo híbrido (OpenAI + Lógica de contingencia) clasifica al paciente en un Nivel de Triaje (del 1 al 5).
3. Los médicos ven el panel actualizado en tiempo real, priorizando automáticamente a los pacientes con riesgo de vida (Niveles 1 y 2).

---

## ✨ Características Principales

### Para el Paciente (`/admision`)
- **Anamnesis Dinámica:** El formulario se adapta en tiempo real. Si el paciente escribe "dolor de pecho", el sistema preguntará automáticamente sobre irradiación al brazo izquierdo o falta de aire.
- **Validación Robusta:** Formularios protegidos con `React Hook Form` y `Zod` para evitar datos corruptos.
- **UX/UI Moderna:** Diseño limpio por pasos (Wizard) utilizando TailwindCSS para no abrumar al paciente.

### Para el Médico (`/dashboard`)
- **Clasificación por IA:** Integración con la API de OpenAI para analizar los síntomas y proveer una justificación médica del nivel de triaje asignado.
- **Actualizaciones en Tiempo Real:** Uso de `SWR` para mantener la lista de espera sincronizada sin necesidad de recargar la página.
- **Expediente Clínico (Modal):** Vista detallada de las respuestas del paciente y el tiempo exacto de espera.
- **Seguridad (NextAuth):** Panel protegido. Solo el personal autorizado con credenciales válidas puede acceder a la información de los pacientes.

---

## 🛠️ Arquitectura Técnica

Este proyecto está construido como un Monolito utilizando **Next.js App Router**, demostrando *End-to-End Ownership* y la aplicación de principios de Clean Code:

- **Frontend:** React, TailwindCSS, Lucide Icons, Sonner (Toasts).
- **Backend:** Next.js API Routes (`/api/patients`).
- **Base de Datos:** MongoDB (Mongoose) con modelos estrictamente tipados.
- **Autenticación:** NextAuth.js (JWT).
- **IA:** OpenAI SDK.
- **Estructura:** Separación clara de responsabilidades (`src/components`, `src/services`, `src/types`, `src/lib`).

---

## ⚙️ Cómo correr el proyecto en local

Sigue estos pasos para desplegar la aplicación en tu entorno local:

### 1. Clonar el repositorio
```bash
git clone https://github.com/TU_USUARIO/triage-portal.git
cd triage-portal
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
Crea un archivo `.env.local` en la raíz del proyecto y agrega las siguientes variables:

```env
# Conexión a tu clúster de MongoDB Atlas o local
MONGODB_URI=mongodb+srv://<usuario>:<contraseña>@cluster0.xxxxx.mongodb.net/triage_portal_db?retryWrites=true&w=majority

# Clave secreta para NextAuth (puedes generar una aleatoria)
NEXTAUTH_SECRET=tu_clave_super_secreta_aqui_12345
NEXTAUTH_URL=http://localhost:3000

# Clave de OpenAI para la clasificación de triaje inteligente
OPENAI_API_KEY=sk-tu_clave_de_openai_aqui
```

### 4. Iniciar el servidor de desarrollo
```bash
npm run dev
```

### 5. Navegar por la app
- **Portal de Admisión (Pacientes):** [http://localhost:3000/admision](http://localhost:3000/admision)
- **Panel Médico (Dashboard):** [http://localhost:3000/dashboard](http://localhost:3000/dashboard)
  - *Credenciales de prueba:* Usuario: `medico` / Contraseña: `triaje123`

---

## 👨‍💻 Sobre el Autor

Desarrollado con ❤️ y enfocado en resolver problemas reales del sector de la Salud Digital (HealthTech). Abierto a feedback, contribuciones y oportunidades laborales.
