const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs').promises;
const path = require('path');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this-in-production';
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin123'; // Change this!

const DATA_FILE = path.join(__dirname, 'data', 'content.json');

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static('public'));

// Ensure data directory exists
async function ensureDataDir() {
    const dataDir = path.join(__dirname, 'data');
    try {
        await fs.access(dataDir);
    } catch {
        await fs.mkdir(dataDir, { recursive: true });
    }
    
    // Initialize content.json if it doesn't exist
    try {
        await fs.access(DATA_FILE);
    } catch {
        const defaultContent = {
            header: {
                title: "CCO Hub",
                subtitle: "Votre plateforme centrale pour l'information et le support"
            },
            sections: {
                newcomers: {
                    title: "Newcomers",
                    cards: [
                        {
                            title: "Getting Started",
                            description: "Welcome! This section is designed to help you get started quickly and efficiently.",
                            items: [
                                "Introduction to our platform",
                                "Account setup and configuration",
                                "First steps and orientation"
                            ]
                        },
                        {
                            title: "Quick Links",
                            description: "Essential resources for new users.",
                            items: [
                                "FAQ and common questions",
                                "Video tutorials",
                                "Contact support"
                            ]
                        },
                        {
                            title: "Community",
                            description: "Connect with other users and get help.",
                            items: [
                                "Join our community forum",
                                "Attend onboarding sessions",
                                "Meet your support team"
                            ]
                        }
                    ]
                },
                "knowledge-base-update": {
                    title: "Knowledge Base Update",
                    cards: [
                        {
                            title: "Nouvelles mises à jour",
                            description: "Dernières mises à jour de la base de connaissances.",
                            items: [
                                "Documentation technique",
                                "Guides pratiques",
                                "Procédures mises à jour"
                            ]
                        },
                        {
                            title: "Articles récents",
                            description: "Articles et tutoriels récemment ajoutés ou modifiés.",
                            items: [
                                "Nouveaux guides",
                                "Articles mis à jour",
                                "Ressources récentes"
                            ]
                        },
                        {
                            title: "Recherche",
                            description: "Trouvez rapidement des réponses dans la base de connaissances.",
                            items: [
                                "Recherche par mots-clés",
                                "Parcourir par catégorie",
                                "Articles populaires"
                            ]
                        }
                    ]
                },
                incidents: {
                    title: "Incidents",
                    cards: [
                        {
                            title: "Incidents en cours",
                            description: "Suivi des incidents actuellement en cours de résolution.",
                            items: [
                                "Statut des incidents",
                                "Temps de résolution",
                                "Impact sur les services"
                            ]
                        },
                        {
                            title: "Historique des incidents",
                            description: "Consultation des incidents résolus récemment.",
                            items: [
                                "Incidents résolus",
                                "Rapports d'incidents",
                                "Analyses post-incident"
                            ]
                        },
                        {
                            title: "Procédures d'incident",
                            description: "Documentation sur la gestion des incidents.",
                            items: [
                                "Procédures d'escalade",
                                "Contacts d'urgence",
                                "Checklist de résolution"
                            ]
                        }
                    ]
                },
                "general-informations": {
                    title: "General Informations",
                    cards: [
                        {
                            title: "Informations générales",
                            description: "Informations importantes et annonces générales.",
                            items: [
                                "Annonces importantes",
                                "Nouvelles de l'équipe",
                                "Événements à venir"
                            ]
                        },
                        {
                            title: "Ressources utiles",
                            description: "Liens et ressources utiles pour votre travail quotidien.",
                            items: [
                                "Liens rapides",
                                "Outils internes",
                                "Ressources partagées"
                            ]
                        },
                        {
                            title: "Contact et support",
                            description: "Comment obtenir de l'aide et contacter les équipes.",
                            items: [
                                "Contacts de l'équipe",
                                "Channels de support",
                                "Horaires de disponibilité"
                            ]
                        }
                    ]
                }
            }
        };
        await fs.writeFile(DATA_FILE, JSON.stringify(defaultContent, null, 2));
    }
}

// Helper function to read content
async function getContent() {
    try {
        const data = await fs.readFile(DATA_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error reading content:', error);
        return null;
    }
}

// Helper function to save content
async function saveContent(content) {
    try {
        await fs.writeFile(DATA_FILE, JSON.stringify(content, null, 2));
        return true;
    } catch (error) {
        console.error('Error saving content:', error);
        return false;
    }
}

// Authentication middleware
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
        return res.status(401).json({ error: 'Access token required' });
    }

    jwt.verify(token, JWT_SECRET, (err, user) => {
        if (err) {
            return res.status(403).json({ error: 'Invalid or expired token' });
        }
        req.user = user;
        next();
    });
}

// Routes

// Serve main page
app.get('/', async (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Serve admin page
app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

// API: Get content
app.get('/api/content', async (req, res) => {
    const content = await getContent();
    if (content) {
        res.json(content);
    } else {
        res.status(500).json({ error: 'Failed to load content' });
    }
});

// API: Login
app.post('/api/login', async (req, res) => {
    const { password } = req.body;
    
    if (password === ADMIN_PASSWORD) {
        const token = jwt.sign({ admin: true }, JWT_SECRET, { expiresIn: '24h' });
        res.json({ token, message: 'Login successful' });
    } else {
        res.status(401).json({ error: 'Invalid password' });
    }
});

// API: Update content (protected)
app.put('/api/content', authenticateToken, async (req, res) => {
    const newContent = req.body;
    const success = await saveContent(newContent);
    
    if (success) {
        res.json({ message: 'Content updated successfully' });
    } else {
        res.status(500).json({ error: 'Failed to update content' });
    }
});

// Initialize server
async function startServer() {
    await ensureDataDir();
    app.listen(PORT, () => {
        console.log(`🚀 Server running on http://localhost:${PORT}`);
        console.log(`📝 Admin panel: http://localhost:${PORT}/admin`);
        console.log(`🔑 Default admin password: ${ADMIN_PASSWORD}`);
        console.log(`⚠️  Please change the admin password in .env file for production!`);
    });
}

startServer();

