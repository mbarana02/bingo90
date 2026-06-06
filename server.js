const express = require('express');
const path = require('path');

const app = express();
// Mampiasa ny PORT omen'ny Railway rehefa alefa any, na 3000 raha eo amin'ny solosaina
const PORT = process.env.PORT || 3000;

// Mampiasa ny dossier 'public' ho an'ny rakitra HTML, CSS, JS (static files)
app.use(express.static(path.join(__dirname, 'public')));

// Mandefa ny pejy index.html rehefa misy mitsidika ny tranonkala (route '/')
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Mampandeha ny serveur ary mampiseho hafatra fanamarinana
app.listen(PORT, () => {
    console.log(`✅ Le serveur Bingo90 est lancé avec succès sur le port ${PORT}`);
    console.log(`🌐 Ouvrez votre navigateur et allez sur : http://localhost:${PORT}`);
});