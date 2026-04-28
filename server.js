import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Serve static assets
app.use(express.static(path.join(__dirname, 'public')));

// Route handlers for HTML pages
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public/index.html')));
app.get('/dashboard', (req, res) => res.sendFile(path.join(__dirname, 'public/dashboard.html')));
app.get('/profiles', (req, res) => res.sendFile(path.join(__dirname, 'public/profiles.html')));
app.get('/search', (req, res) => res.sendFile(path.join(__dirname, 'public/search.html')));

app.listen(PORT, () => {
    console.log(`Web Portal running at http://localhost:${PORT}`);
});