const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const cors = require('cors');

app.use(cors());
app.use(express.json());

const DATA_PATH = path.join(__dirname, 'data.json');

function readData() {
  if (!fs.existsSync(DATA_PATH)) {
    return [];
  }
  const raw = fs.readFileSync(DATA_PATH);
  return JSON.parse(raw);
}

function saveData(data) {
  fs.writeFileSync(DATA_PATH, JSON.stringify(data, null, 2));
}

// GET lista todos itens
app.get('/api/itens', (req, res) => {
  const data = readData();
  res.json(data);
});

// POST cadastra novo item
app.post('/api/itens', (req, res) => {
  const { titulo, genero, descricao, imagem } = req.body;
  if (!titulo || !genero || !imagem) {
    return res.status(400).json({ error: 'Campos obrigatórios faltando' });
  }
  const data = readData();
  const id = Date.now().toString();
  const newItem = {
    id,
    titulo,
    genero,
    descricao: descricao || '',
    imagem,
    gostei: 0,
    naogostei: 0,
  };
  data.push(newItem);
  saveData(data);
  res.status(201).json(newItem);
});

// POST voto (positivo ou negativo)
app.post('/api/itens/:id/voto', (req, res) => {
  const { id } = req.params;
  const { tipo } = req.body; // 'gostei' ou 'naogostei'
  if (!['gostei', 'naogostei'].includes(tipo)) {
    return res.status(400).json({ error: 'Tipo de voto inválido' });
  }
  const data = readData();
  const item = data.find(i => i.id === id);
  if (!item) {
    return res.status(404).json({ error: 'Item não encontrado' });
  }
  item[tipo]++;
  saveData(data);
  res.json(item);
});

// GET votos totais gerais
app.get('/api/votos/totais', (req, res) => {
  const data = readData();
  let totalGostei = 0, totalNaoGostei = 0;
  data.forEach(item => {
    totalGostei += item.gostei;
    totalNaoGostei += item.naogostei;
  });
  res.json({ totalGostei, totalNaoGostei });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Backend rodando na porta ${PORT}`));