# 🚀 Tensai – AI-Powered Interview Preparation Platform

<div align="center">

![Next.js](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-Frontend-blue?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-Styling-38B2AC?style=for-the-badge&logo=tailwind-css)
![Prisma](https://img.shields.io/badge/Prisma-ORM-2D3748?style=for-the-badge&logo=prisma)
![AI Powered](https://img.shields.io/badge/AI-Powered-purple?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

</div>

---

## 🌟 Overview

**Tensai** is an AI-powered interview preparation platform designed to help students, job seekers, and professionals prepare smarter for interviews.

The platform simulates realistic interview experiences, provides AI-generated feedback, and helps users improve communication, confidence, and technical readiness through personalized practice sessions.

Built with modern web technologies and AI integration, Tensai aims to make interview preparation accessible, interactive, and effective.

---

## ✨ Features

### 🎤 AI Mock Interviews
- Simulated interview sessions powered by AI
- Dynamic question generation
- Personalized interview experiences
- Real-time interaction flow

### 🧠 AI Feedback System
- Performance analysis
- Answer quality evaluation
- Communication insights
- Improvement suggestions

### 👤 Authentication System
- Secure user authentication
- Personalized dashboard access
- Session-based user management

### 📊 User Dashboard
- Track interview attempts
- View progress history
- Performance analytics
- Personalized recommendations

### 🎯 Smart Interview Categories
Practice interviews for:
- Software Engineering
- Data Science
- Product Roles
- Behavioral Interviews
- Technical Screening

### 🌙 Modern UI/UX
- Clean responsive design
- Dark mode support
- Gen-Z inspired modern interface
- Smooth user experience

---

## 🛠 Tech Stack

### Frontend
- **Next.js 15**
- **React.js**
- **Tailwind CSS**
- **ShadCN UI**
- **React Hook Form**
- **Zod**

### Backend
- **Node.js**
- **Next.js API Routes / Server Actions**

### Database
- **PostgreSQL**
- **Prisma ORM**

### AI / Integrations
- **LLM API Integration**
- **AI Response Generation**
- **Interview Evaluation Engine**

### Authentication
- **Clerk / Auth Provider**

### Deployment
- **Vercel**

---

## 📂 Project Structure

```bash
tensai/
│
├── app/                # Next.js App Router pages
├── components/         # Reusable UI components
├── lib/                # Utility functions / helpers
├── prisma/             # Database schema & migrations
├── public/             # Static assets
├── hooks/              # Custom React hooks
├── styles/             # Global styling
└── config/             # Configuration files
```

---

## ⚙️ Installation

### 1. Clone Repository

```bash
git clone https://github.com/RahulSingh-DS/tensai.git
cd tensai
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file:

```env
DATABASE_URL=
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
AI_API_KEY=
```

---

### 4. Setup Prisma

```bash
npx prisma generate
npx prisma migrate dev
```

---

### 5. Run Development Server

```bash
npm run dev
```

Application runs on:

```bash
http://localhost:3000
```

---

## 🧠 How It Works

1. User signs up / logs in
2. Selects interview category
3. AI generates tailored interview questions
4. User answers interview prompts
5. AI evaluates responses
6. Personalized feedback is displayed
7. Progress is tracked over time

---

## 📸 Screenshots

Add screenshots here:

```markdown
![Dashboard](./screenshots/dashboard.png)
![Interview Session](./screenshots/interview.png)
![Feedback](./screenshots/feedback.png)
```

---

## 🚀 Future Improvements

- Voice-based mock interviews
- Speech analysis
- Resume-based interview customization
- Company-specific interview preparation
- Coding interview simulator
- Real-time speech confidence scoring
- AI career coach
- Interview recording playback

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/amazing-feature
```

3. Commit changes

```bash
git commit -m "Added amazing feature"
```

4. Push changes

```bash
git push origin feature/amazing-feature
```

5. Open Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Rahul Singh**

Data Science Student | AI Builder | Full Stack Developer

GitHub:  
https://github.com/RahulSingh-DS

---

## ⭐ Support

If you like this project:

⭐ Star the repository  
🍴 Fork the project  
📢 Share it with others

---

<div align="center">

**Built with ❤️ by Rahul Singh**

</div>
