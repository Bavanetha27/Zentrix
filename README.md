# 🚀 Zentrix

### *Bring Your AI. Build Without Limits.*

---

## 🌟 Overview

**Zentrix** is a **multimodal AI developer playground** that allows users to connect, use, and compare multiple AI models in one unified platform.

Instead of being limited to a single provider, Zentrix empowers users to **bring their own AI APIs**, giving full control over cost, performance, and flexibility. It is designed for developers who want to **experiment, benchmark, and build workflows using different AI models seamlessly**.

---

## 💡 What is Zentrix?

Zentrix is a platform where:

* You **add your own AI APIs**
* You **run multiple models in one place**
* You **compare outputs easily**
* You **experiment and build workflows**

👉 In short: **A developer playground to control and compare AI models**

---

## ✨ Features

* 🔌 **Bring Your Own AI (BYO-AI)**
  Add and manage your own API keys (OpenAI, Gemini, Hugging Face, etc.)

* ⚖️ **Model Comparison Engine**
  Run the same input across multiple models and compare results side-by-side

* 🧪 **Developer Playground**
  Test, debug, and experiment with AI APIs in a single interface

* 🔄 **Workflow Builder (Upcoming)**
  Combine multiple AI models into pipelines

* 📊 **Logs & Performance Tracking (Upcoming)**
  Monitor responses, latency, and usage

---

## 🛠 Tech Stack

### 🖥️ Frontend

* React.js
* TypeScript
* Tailwind CSS

### ⚙️ Backend

* Node.js
* Express.js

### 🗂 Database

* MongoDB

---

## 🧩 Architecture Overview

```id="arch1"
User Input  
   ↓  
Zentrix Backend (API Gateway)  
   ↓  
User Configured AI APIs  
   ↓  
Response Processing & Comparison  
   ↓  
Frontend Display  
```

---

## 🚀 Getting Started

### 📌 Prerequisites

* Node.js (v18+)
* MongoDB

---

### ⚙️ Installation

```bash id="install1"
git clone https://github.com/your-username/zentrix.git
cd zentrix

cd client
npm install

cd ../server
npm install
```

---

### 🔑 Environment Setup

Create a `.env` file in the **server** folder:

```env id="env1"
PORT=5000
MONGO_URI=your_mongodb_uri
```

👉 API keys are **not stored here** — users add them inside the app.

---

### ▶️ Run the Project

```bash id="run1"
# Start backend
cd server
npm run dev

# Start frontend
cd client
npm start
```

---

## 📌 Roadmap

* [x] Project Setup
* [ ] API key management system
* [ ] Model comparison feature
* [ ] Save prompts & responses
* [ ] Workflow builder
* [ ] Performance dashboard

---

## 🤝 Contributing

We welcome contributions! 🚀

1. Fork the repository
2. Create a branch

   ```
   git checkout -b feature/your-feature
   ```
3. Commit your changes
4. Push and open a Pull Request

---

## 🛡 License

This project is licensed under the MIT License.

---

## ⭐ Support

If you like this project, give it a ⭐ and contribute!

---

### 💬 Zentrix — *Your AI. Your Control.*
