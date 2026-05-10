import dotenv from 'dotenv';
dotenv.config();

import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import axios from "axios";
import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import { config } from './src/config';

// Initialize Firebase Admin
try {
  if (config.firebaseConfig.projectId && config.firebaseConfig.privateKey && config.firebaseConfig.clientEmail) {
    initializeApp({
      credential: cert({
        projectId: config.firebaseConfig.projectId,
        privateKey: config.firebaseConfig.privateKey,
        clientEmail: config.firebaseConfig.clientEmail,
      })
    });
  } else {
    // Fallback to default credentials provided by the environment
    initializeApp();
  }
} catch (e) {
  console.warn("Firebase Admin fallback initialization", e);
}

const db = getFirestore();

async function startServer() {
  const app = express();
  const PORT = config.port;

  app.use(express.json());

  const SOFIFA_BASE_URL = config.sofifaUrl;

  // Cache helper
  const getCachedData = async (endpoint: string) => {
    try {
      const doc = await db.collection('api_cache').doc(Buffer.from(endpoint).toString('base64')).get();
      if (doc.exists) {
        const data = doc.data();
        if (data && new Date(data.expiresAt) > new Date()) {
          return JSON.parse(data.responseJson);
        }
      }
    } catch (e) {
      console.error("Cache read error:", e);
    }
    return null;
  };

  const setCachedData = async (endpoint: string, responseJson: any) => {
    try {
      const expiresAt = new Date();
      expiresAt.setHours(expiresAt.getHours() + 24); // 24h cache
      await db.collection('api_cache').doc(Buffer.from(endpoint).toString('base64')).set({
        endpoint,
        responseJson: JSON.stringify(responseJson),
        cachedAt: new Date().toISOString(),
        expiresAt: expiresAt.toISOString()
      });
    } catch (e) {
      console.error("Cache write error:", e);
    }
  };

  // SoFIFA Proxy
  app.get("/api/sofifa/*", async (req, res) => {
    const endpoint = req.params[0];
    const query = req.url.split('?')[1] || '';
    const fullRelativePath = query ? `${endpoint}?${query}` : endpoint;
    
    try {
      const cached = await getCachedData(fullRelativePath);
      if (cached) {
        return res.json(cached);
      }

      const response = await axios.get(`${SOFIFA_BASE_URL}/${fullRelativePath}`, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
        }
      });
      
      await setCachedData(fullRelativePath, response.data);
      res.json(response.data);
    } catch (error: any) {
      res.status(500).json({ error: "Failed to fetch from SoFIFA", details: error?.message });
    }
  });

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Vite middleware
  if (config.nodeEnv !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
