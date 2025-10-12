require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const router = require('./routes/router');

const notFound = require('./controllers/middlewares/notFound');
const logger = require('./controllers/middlewares/logger');
const errorHandler = require('./controllers/middlewares/errorHandler');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(logger);
app.use('/api', router);

// Connexion à MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('✅ Connecté à MongoDB'))
.catch((err) => console.error('❌ Erreur de connexion MongoDB :', err));

// Route test
app.get('/', (req, res) => {
  res.send('Hello MongoDB + Express 👋');
});

app.use(notFound);
app.use(errorHandler);

// Démarrage du serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Serveur lancé sur le port http://localhost:${PORT}`));
