# 🌟 Kaviya Portfolio

A modern, responsive full-stack personal portfolio website for **Kaviya C** — **Python Developer** with knowledge of **Artificial Intelligence and Data Science**. Built with a **React.js (Vite)** frontend and a **Django + Django REST Framework + SQLite** backend, featuring a **Navy Blue (`#14213D`)**, **Cream (`#F4EDED`)**, and **Coral (`#FF6B5B`)** visual theme, interactive project modals, resume preview/download, and a database-backed contact form.

[![React](https://img.shields.io/badge/React-18.3.1-14213D?style=flat&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0.5-14213D?style=flat&logo=vite&logoColor=646CFF)](https://vite.dev/)
[![Django](https://img.shields.io/badge/Django-5.1+-14213D?style=flat&logo=django&logoColor=44B78B)](https://www.djangoproject.com/)
[![DRF](https://img.shields.io/badge/Django%20REST%20Framework-3.15+-14213D?style=flat&logo=django&logoColor=FF6B5B)](https://www.django-rest-framework.org/)
[![SQLite](https://img.shields.io/badge/Database-SQLite-14213D?style=flat&logo=sqlite&logoColor=F4EDED)](https://www.sqlite.org/)

🔗 **Repository:** [github.com/Kavyapriya2205/2.-Kaviya_Portfolio](https://github.com/Kavyapriya2205/2.-Kaviya_Portfolio)

---

## 👩‍💻 About Me

**Kaviya C**  
*Python Developer | Artificial Intelligence & Data Science*

> Python Developer with knowledge of Artificial Intelligence and Data Science, skilled in Python, Django, Streamlit, and AI technologies. Interested in developing efficient applications and implementing AI solutions.

- 🎓 **Education:** B.Tech in Artificial Intelligence and Data Science — Muthayammal Engineering College, Rasipuram, Namakkal *(Graduation: 2026 Expected)*
- 💼 **Experience:** Front-End Intern — Refinement Software Solutions Pvt. Ltd *(Dec 2024 – Jan 2025)*
- 🏆 **Achievement:** Consistent on LeetCode with a 20-day streak badge

---

## 📖 Project Overview

This portfolio presents Kaviya C's profile, technical skills, academic background, internship experience, certifications, and projects in an interactive single-page web application connected to a Django REST backend.

The frontend uses centralized portfolio data (`frontend/src/data/resumeData.js`), custom CSS3 animations with `IntersectionObserver` scroll reveals and 3D pointer-tilt cards, and an Axios service (`frontend/src/services/api.js`) that communicates with the Django REST API to validate and store visitor contact messages in SQLite.

---

## ✨ Key Features

- **Responsive Sticky Navigation Bar:** Custom `KC` SVG monogram, smooth-scroll links (`Home`, `About Me`, `Projects`, `Services`, `Experience`, `Contact`), glowing Coral `Contact` CTA, and a mobile hamburger drawer (`Education`, `Certifications`, `Resume`).
- **Hero Showcase:** Bold serif display typography, quick profile metadata chips (location, email, LinkedIn, GitHub), floating profile card with portrait photo (`/assets/profile.jpg`), `Previous Projects` scroll button, and `Download Resume` button.
- **About Me Section:** Portrait card with offset Coral frame, expandable highlights (`Education`, `Core Technologies`, `Experience`, `Achievement`), `HIRE ME` action, and direct `RESUME` PDF link (`/resume/Kaviya_C_Resume.pdf`).
- **Interactive Projects Section:** Category tabs (`All Projects`, `Full-Stack Web`, `AI & Multimodal`), alternating two-column project showcase, and an accessible detail modal (`Read more`, `Next Project`, and GitHub links) covering:
  - **Hospital Management System** (`Java`, `JDBC`, `MySQL`, `React.js`, `Git`, `GitHub`)
  - **VETASSIST AI – Multimodal Veterinary Chatbot** (`Python`, `NLP`, `Large Language Models (LLMs)`, `BLIP` — presented at **IEEE ICAAIC 2025**)
- **Technical Skills Grid:** Categorized skill cards (`Programming Languages`, `Web Development`, `Backend & Database Technologies`, `Tools & Platforms`, `AI & Emerging Technologies`) with show/hide toggle.
- **Experience & Tech Icon Grid:** Custom inline SVG brand icons for all listed technologies alongside an expandable `Front-End Intern` timeline and summary metrics.
- **Education, Certifications & Achievements:** Academic timeline (`B.Tech`, `12th`, `10th`), 4 verified certifications (`IEEE ICAAIC 2025`, `NPTEL`, `Microsoft & SAP Learnathon`, `8+ Industry-Certified Courses`), and LeetCode streak badge.
- **Full-Stack Contact Form:** Client-side and DRF serializer validation (`name`, `email`, `subject`, `message`), inline field error display, status alerts, and persistent SQLite storage viewable in Django Admin.
- **Smooth Motion & Accessibility:** Scroll-reveal animations, 3D tilt hover micro-interactions, and `prefers-reduced-motion` support.

---

## 🛠️ Technologies Used

| Layer | Technology | Version / Purpose |
| :--- | :--- | :--- |
| **Frontend UI** | React & React DOM | `^18.3.1` — Component-based UI |
| **Build Tool** | Vite & `@vitejs/plugin-react` | `^6.0.5` / `^4.3.4` — Dev server & production bundler |
| **HTTP Client** | Axios | `^1.7.9` — API communication with Django backend |
| **Icons** | Lucide React | `^0.468.0` — Crisp vector UI icons + custom tech SVGs |
| **Styling & Fonts** | CSS3 & Google Fonts | Custom Navy/Cream/Coral theme (`Plus Jakarta Sans`, `Outfit`, `Playfair Display`) |
| **Backend Framework** | Django | `>=5.1,<6.0` — Web framework & ORM |
| **API Layer** | Django REST Framework | `>=3.15,<4.0` — REST endpoints & serializer validation |
| **CORS Support** | `django-cors-headers` | `>=4.4,<5.0` — Cross-origin support for local Vite dev ports |
| **Env Config** | `python-dotenv` | `>=1.0,<2.0` — `.env` environment variable loading |
| **Database** | SQLite (`db.sqlite3`) | Persistent storage for `ContactMessage` records |

---

## 🧩 Frontend and Backend Details

### Frontend (`frontend/`)
- **Dev Server & Proxy:** Configured in `frontend/vite.config.js` to run on `http://localhost:5174` and proxy `/api` calls to `http://127.0.0.1:8001` (overridable via `VITE_PROXY_TARGET` or `VITE_API_BASE_URL`).
- **API Client (`frontend/src/services/api.js`):** Exposes `submitContactMessage(payload)` (`POST /api/contact/`) and `checkApiHealth()` (`GET /api/health/`).
- **Static Assets (`frontend/public/`):** Houses `assets/profile.jpg`, `resume/Kaviya_C_Resume.pdf`, and `favicon.svg`.

### Backend (`backend/`)
- **Django Project (`config/`):** Configures `INSTALLED_APPS` (`corsheaders`, `rest_framework`, `portfolio_api`), `Asia/Kolkata` timezone, SQLite database, and CORS allowed origins (`http://localhost:5173`, `http://127.0.0.1:5173`, `http://localhost:5174`, `http://127.0.0.1:5174`).
- **Database Model (`portfolio_api/models.py`):** `ContactMessage` stores `name`, `email`, `subject`, `message`, and `created_at` (ordered newest-first) and is registered in Django Admin (`portfolio_api/admin.py`).
- **API Endpoints:**

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/` | API service status and endpoint index |
| `GET` | `/api/health/` | Lightweight health check (`{"status": "ok", "service": "kaviya-portfolio-api"}`) |
| `POST` | `/api/contact/` | Validates payload (`ContactMessageSerializer`) and saves to `db.sqlite3` |
| `GET` | `/admin/` | Django Admin dashboard for viewing contact submissions |

---

## 📁 Project Folder Structure

```text
Kaviya_Portfolio/
├── .gitignore
├── README.md
├── backend/
│   ├── .env.example
│   ├── manage.py
│   ├── requirements.txt
│   ├── db.sqlite3
│   ├── config/
│   │   ├── __init__.py
│   │   ├── settings.py
│   │   ├── urls.py
│   │   └── wsgi.py
│   └── portfolio_api/
│       ├── __init__.py
│       ├── admin.py
│       ├── models.py
│       ├── serializers.py
│       ├── tests.py
│       ├── urls.py
│       ├── views.py
│       └── migrations/
│           ├── __init__.py
│           └── 0001_initial.py
└── frontend/
    ├── index.html
    ├── package.json
    ├── package-lock.json
    ├── vite.config.js
    ├── public/
    │   ├── favicon.svg
    │   ├── assets/
    │   │   └── profile.jpg
    │   └── resume/
    │       └── Kaviya_C_Resume.pdf
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── components/
        │   ├── EditorialDecor.jsx
        │   ├── Footer.jsx
        │   ├── Navbar.jsx
        │   └── fantasy/
        │       ├── AtmosphericParticles.jsx
        │       ├── BackpackScene.jsx
        │       ├── FantasyCave.jsx
        │       ├── HeroScene.jsx
        │       └── SteppingStones.jsx
        ├── data/
        │   └── resumeData.js
        ├── sections/
        │   ├── About.jsx
        │   ├── AdventureMap.jsx
        │   ├── Certifications.jsx
        │   ├── Contact.jsx
        │   ├── Education.jsx
        │   ├── Experience.jsx
        │   ├── Hero.jsx
        │   ├── Projects.jsx
        │   └── Skills.jsx
        ├── services/
        │   └── api.js
        └── styles/
            └── portfolio.css
```

---

## 📋 Prerequisites

Make sure the following tools are installed on your machine:

- **Python** (with `pip` and `venv`)
- **Node.js & npm**
- **Git**

---

## ⚙️ Installation and Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/Kavyapriya2205/2.-Kaviya_Portfolio.git
cd 2.-Kaviya_Portfolio
```

*(If your local folder is named `Kaviya_Portfolio`, navigate into `Kaviya_Portfolio`.)*

### 2. Backend Setup (Django + DRF)

**On Windows (PowerShell):**

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
python manage.py migrate
```

**On macOS / Linux:**

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
python manage.py migrate
```

> **Note:** Update `.env` if needed to include `http://localhost:5174,http://127.0.0.1:5174` in `CORS_ALLOWED_ORIGINS` (already included in the default fallback inside `config/settings.py`).

### 3. Frontend Setup (React + Vite)

Open a second terminal from the project root:

```bash
cd frontend
npm install
```

---

## 🚀 How to Run the Project

### 1. Start the Django Backend

From the `backend/` directory (with the virtual environment activated):

```powershell
# Windows PowerShell
.\venv\Scripts\python.exe manage.py runserver 127.0.0.1:8001
```

```bash
# macOS / Linux
python manage.py runserver 127.0.0.1:8001
```

The backend API will run at `http://127.0.0.1:8001` (health check: `http://127.0.0.1:8001/api/health/`).

### 2. Start the React Frontend

From the `frontend/` directory:

```bash
npm run dev
```

Open **`http://localhost:5174`** in your browser. Vite automatically proxies `/api/*` requests to `http://127.0.0.1:8001`.

### 3. Build for Production & Run Tests

- **Build Frontend Production Bundle (`frontend/dist/`):**

  ```bash
  cd frontend
  npm run build
  ```

- **Preview Production Build Locally:**

  ```bash
  cd frontend
  npm run preview
  ```

- **Run Backend API Tests (`portfolio_api/tests.py`):**

  ```powershell
  cd backend
  .\venv\Scripts\python.exe manage.py test
  ```

---

## 🔮 Future Enhancements

- Configure automated email notifications via Django SMTP whenever a new `ContactMessage` is submitted.
- Expose dynamic API endpoints for projects, skills, and certifications to manage portfolio content directly from Django Admin.
- Add production deployment configurations (e.g., Gunicorn/WhiteNoise for Django and static hosting for the Vite build).
- Add live interactive demos or embedded video previews for featured AI and full-stack projects.

---

## 📬 Contact Information

- **Name:** Kaviya C
- **Email:** [Kavyapriya2205@gmail.com](mailto:Kavyapriya2205@gmail.com)
- **Phone:** `9443735755`
- **Location:** Sankagiri, Salem-637301
- **LinkedIn:** [linkedin.com/in/kavya-chithambaram](https://www.linkedin.com/in/kavya-chithambaram)
- **GitHub:** [github.com/Kavyapriya2205](https://github.com/Kavyapriya2205)

---

## 🔗 GitHub Repository

- **Project Repository:** [https://github.com/Kavyapriya2205/2.-Kaviya_Portfolio](https://github.com/Kavyapriya2205/2.-Kaviya_Portfolio)
