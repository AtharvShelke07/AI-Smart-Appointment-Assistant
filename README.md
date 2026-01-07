# AI Smart Appointment Assistant

AI Smart Appointment Assistant is a web-based application that uses conversational AI to help patients book medical appointments easily by chatting about their symptoms instead of filling traditional forms.

The AI interacts naturally with users, asks follow-up questions, and automatically books an appointment when a valid time slot is provided.

---

## 🎯 Problem Statement

Patients often face challenges such as:
- Difficulty identifying the correct doctor based on symptoms
- Slow and inefficient appointment booking processes
- Poor user experience with form-based systems

These issues lead to delays and frustration for both patients and healthcare providers.

---

## 💡 Solution

This project provides a **chat-based AI appointment system** that:
- Converses naturally with patients
- Collects symptoms step-by-step
- Asks intelligent follow-up questions
- Detects valid appointment time slots
- Automatically books appointments
- Stores appointment data securely
- Allows doctors to view appointments through a dashboard

---

## 🚀 Key Features

- User authentication using Firebase
- Conversational AI chat powered by Google Gemini
- Intelligent follow-up questioning
- Strict time-slot validation to avoid false bookings
- Automatic appointment booking
- Patient-specific appointment history
- Doctor dashboard with real-time updates (via refresh)

---

## 🛠️ Technologies Used

### Google Technologies
- **Google Gemini API** – Conversational AI
- **Firebase Authentication** – Secure login and signup
- **Cloud Firestore** – Database for appointments and users

### Other Technologies
- Node.js
- Express.js
- HTML, CSS, JavaScript
- Git & GitHub

---

## 📂 Project Structure

      
      AI-Smart-Appointment-Assistant/
      ├── backend/
      │   └── app.js
      ├── frontend/
      │   ├── login.html
      │   ├── dashboard.html
      │   ├── chat.html
      │   └── doctor.html
      ├── .gitignore
      └── README.md




---

## ⚙️ How to Run the Project

### Backend Setup

1. Navigate to the backend directory:
    ```bash
    cd backend
2. Install dependencies:
   ```bash
    npm install
3. Create a .env file inside backend/:
     ```bash
    GEMINI_API_KEY=your_gemini_api_key
4. Add Firebase service account file:
    ```bash
    serviceAccountKey.json
5. Start the backend server:
     ```bash
    node app.js
  Backend will run at:
     ```bash
    http://localhost:5000
    ```
 

### Frontend Setup

1. Open the frontend folder
2. Open login.html in a web browser
3. Sign up or log in and start chatting with the AI assistant

---

### 🔄 Application Flow

1. User logs in securely
2. User chats with the AI about symptoms
3. AI asks follow-up questions
4. User provides a preferred time slot
5. Appointment is booked automatically
6. Doctor views appointments on the dashboard

---

### Note

This project is developed as an MVP (Minimum Viable Product) to demonstrate an AI-driven medical appointment workflow.
Future enhancements may include notifications, doctor authentication, and multilingual support.
