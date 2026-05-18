const express = require('express');
const fs = require('fs');
const app = express();

app.use(express.json());
app.use(express.static('public')); 

const SAVE_FILE = 'save.txt';

app.get('/load', (req, res) => {
    if (fs.existsSync(SAVE_FILE)) {
        const data = fs.readFileSync(SAVE_FILE, 'utf8');
        console.log("Progresso carregado!");
        res.json(JSON.parse(data));
    } else {
        res.json({ moedas: 0, plantas: 0 });
    }
});

app.post('/save', (req, res) => {
    const data = JSON.stringify(req.body);
    fs.writeFileSync(SAVE_FILE, data);
    console.log("Progresso salvo no TXT!");
    res.send({ status: 'OK' });
});

app.listen(3000, () => console.log('Servidor rodando em http://localhost:3000'));
