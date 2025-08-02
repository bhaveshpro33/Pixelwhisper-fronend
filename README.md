# PixelWhisper 🧠✨🔐

**PixelWhisper** is a cutting-edge web application that empowers users to encrypt and decrypt images with a simple, elegant, and secure interface. Built with modern tools and frameworks, PixelWhisper delivers a seamless and privacy-first user experience.

---

## 🚀 Features

- 🔒 Secure image encryption & decryption
- 🎨 Minimal, intuitive UI
- ⚡ Super-fast performance with Vite + React
- 📱 Fully responsive for mobile and desktop
- 🧩 Built with modular components for scalability

---

## 🛠️ Tech Stack

### 🧩 Frontend

- **Framework**: [React.js](https://reactjs.dev/)
- **Tooling**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Routing & State**: React Router, Context API

### 🔧 Backend

- **Runtime**: Java 17
- **Framework**: Spring Boot
- **Security**: Spring Security with JWT Authentication
- **Encryption**: AES & Twofish algorithms
- **Build Tool**: Maven
- **API**: RESTful Endpoints

### ☁️ Deployment

- **Frontend**: [Vercel](https://vercel.com/)
- **Backend**: Deployed independently (Spring Boot app)

---

## 📦 Getting Started (Local Development)

### 🔹 Clone the repository

```bash
git clone https://github.com/your-username/pixelwhisper-frontend.git
cd pixelwhisper-frontend
```

### 🔹 Install dependencies

```bash
npm install
```

### 🔹 Create a `.env` file

```bash
touch .env
```

Add the following:

```env
VITE_BACKEND_URL=your_backend_api_url_here
```

> ⚠️ Replace `your_backend_api_url_here` with the actual backend API URL.

### 🔹 Start the development server

```bash
npm run dev
```

Visit: [http://localhost:5173](http://localhost:5173)

---

## 📁 Project Structure

```
pixelwhisper-frontend/
├── public/
├── src/
│   ├── components/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   └── main.jsx
├── .env
├── index.html
├── package.json
└── vite.config.js
```

---

## 🚀 Deployment on Vercel

1. Push your project to GitHub.
2. Go to [Vercel](https://vercel.com/) and import your GitHub repo.
3. Add your environment variable `VITE_BACKEND_URL` in Vercel's **Environment Variables** settings.
4. Hit **Deploy**.

> Vercel will handle the build and host your app with automatic CI/CD.

---

## 📮 Contact

Made with 💙 by **Bhavesh Ulhas Kondaskar**

📧 bhaveshkondaskar34@outlook.com



---

## ⭐ Star the repo

If you like this project, don’t forget to ⭐ the repo and share it with others!
