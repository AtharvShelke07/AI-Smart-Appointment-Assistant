const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const admin = require("firebase-admin");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const serviceAccount = require("./serviceAccountKey.json");

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

/* =========================
   FIREBASE INIT
========================= */
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});
const db = admin.firestore();

/* =========================
   GEMINI INIT (STABLE)
========================= */
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: "gemini-1.0-pro", // DO NOT CHANGE
});

/* =========================
   STRICT TIME DETECTION
========================= */
function extractTime(text) {
  /*
    VALID:
    - 10:30
    - 10:30 am
    - 2 pm
    - 02:00 PM

    INVALID:
    - 2
    - 10
    - 2 days
  */

  const regex =
    /\b(\d{1,2})(:\d{2})\s?(am|pm)?\b|\b(\d{1,2})\s?(am|pm)\b/i;

  const match = text.match(regex);
  if (!match) return null;

  // Case: 10:30 or 10:30 am
  if (match[1] && match[2]) {
    const hour = match[1];
    const minute = match[2].replace(":", "");
    const period = match[3] ? match[3].toUpperCase() : "";
    return `${hour}:${minute} ${period}`.trim();
  }

  // Case: 2 pm
  if (match[4] && match[5]) {
    const hour = match[4];
    const period = match[5].toUpperCase();
    return `${hour}:00 ${period}`.trim();
  }

  return null;
}

/* =========================
   CHAT + BOOKING ROUTE
========================= */
app.post("/chat", async (req, res) => {
  try {
    const { uid, messages } = req.body;

    if (!uid || !Array.isArray(messages)) {
      return res.json({
        reply: "❌ Invalid chat data",
        booked: false,
      });
    }

    const lastUserMessage = messages[messages.length - 1].text;

    /* ---------- STEP 1: CHECK TIME ---------- */
    const timeSlot = extractTime(lastUserMessage);

    if (timeSlot) {
      await db.collection("appointments").add({
        patientId: uid,
        doctor: "General Physician",
        urgency: "Medium",
        timeSlot,
        status: "pending",
        createdAt: new Date(),
      });

      return res.json({
        reply: `✅ Appointment booked successfully at ${timeSlot}.`,
        booked: true,
      });
    }

    /* ---------- STEP 2: NORMAL AI CHAT ---------- */
    const conversation = messages
      .map(m => `${m.role}: ${m.text}`)
      .join("\n");

    const prompt = `
You are a friendly AI medical appointment assistant.

Have a natural conversation.
Ask relevant follow-up questions about symptoms.
Do NOT repeat the same sentence.
Only ask for time when enough information is collected.

Conversation so far:
${conversation}
`;

    const result = await model.generateContent(prompt);
    const aiReply = result.response.text();

    return res.json({
      reply: aiReply,
      booked: false,
    });

  } catch (error) {
    console.error("❌ CHAT ERROR:", error.message);

    return res.json({
      reply: "⚠️ Please continue, I am processing your request.",
      booked: false,
    });
  }
});

/* =========================
   DOCTOR DASHBOARD ROUTE
========================= */
app.get("/doctor", async (req, res) => {
  try {
    const snapshot = await db
      .collection("appointments")
      .orderBy("createdAt", "desc")
      .get();

    const appointments = snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));

    res.json(appointments);
  } catch (error) {
    console.error("❌ DOCTOR ERROR:", error.message);
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   SERVER START
========================= */
app.listen(5000, () => {
  console.log("✅ Backend running on http://localhost:5000");
});
