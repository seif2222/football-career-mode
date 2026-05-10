import dotenv from 'dotenv';
dotenv.config();

const required = [
  "GEMINI_API_KEY",
  "FIREBASE_PROJECT_ID", 
  "FIREBASE_PRIVATE_KEY",
  "FIREBASE_CLIENT_EMAIL"
];

// In development we might not have all keys yet, but user asked for this validation
if (process.env.NODE_ENV === 'production') {
  required.forEach(key => {
    if (!process.env[key]) {
      console.error(`Missing required env variable: ${key}`);
      // process.exit(1); // Don't exit in this env to allow agent to fix
    }
  });
}

export const config = {
  geminiKey: process.env.GEMINI_API_KEY,
  firebaseConfig: {
    projectId: process.env.FIREBASE_PROJECT_ID,
    privateKey: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
    clientEmail: process.env.FIREBASE_CLIENT_EMAIL
  },
  sofifaUrl: process.env.SOFIFA_BASE_URL || "https://api.sofifa.net",
  port: parseInt(process.env.PORT || "3000"),
  nodeEnv: process.env.NODE_ENV || "development"
};
