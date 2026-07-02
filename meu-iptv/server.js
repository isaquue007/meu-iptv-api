const express = require('express');
const axios = require('axios');
const app = express();
const PORT = process.env.PORT || 3000;

// Lista de canais e filmes em português
const canais = [
  {
    nome: "Globo HD",
    logo: "https://upload.wikimedia.org/wikipedia/pt/9/9e/Logotipo_da_Rede_Globo.png",
    url: "http://sample.vodobox.net/skate_phantom_flex_4k/skate_phantom_flex_4k.m3u8"
  },
  {
    nome: "SBT HD",
    logo: "https://upload.wikimedia.org/wikipedia/pt/4/41/Logotipo_do_SBT.png",
    url: "http://sample.vodobox.net/skate_phantom_flex_4k/skate_phantom_flex_4k.m3u8"
  },
  {
    nome: "Record HD",
    logo: "https://upload.wikimedia.org/wikipedia/pt/9/93/Logo_da_RecordTV.png",
    url: "http://sample.vodobox.net/skate_phantom_flex_4k/skate_phantom_flex_4k.m3u8"
  }
];

const filmes = [
  {
    nome: "Filme Exemplo 1",
    logo: "https://image.tmdb.org/t/p/w500/exemplo.jpg",
    url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
  },
  {
    nome: "Filme Exemplo 2",
    logo: "https://image.tmdb.org/t/p/w500/exemplo2.jpg",
    url: "http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4"
  }
];

// Rota principal
app.get('/', (req, res) => {
  res.send('🎬 Sua API de IPTV está funcionando!');
});

// Gerar lista M3U
app.get('/playlist.m3u', (req, res) => {
  let m3u = '#EXTM3U\n\n';
  
  // Adicionar canais
  canais.forEach(canal => {
    m3u += `#EXTINF:-1 tvg-logo="${canal.logo}" group-title="Canais",${canal.nome}\n`;
    m3u += `${canal.url}\n\n`;
  });
  
  // Adicionar filmes
  filmes.forEach(filme => {
    m3u += `#EXTINF:-1 tvg-logo="${filme.logo}" group-title="Filmes",${filme.nome}\n`;
    m3u += `${filme.url}\n\n`;
  });
  
  res.setHeader('Content-Type', 'application/x-mpegURL');
  res.send(m3u);
});

// API JSON
app.get('/api/canais', (req, res) => {
  res.json(canais);
});

app.get('/api/filmes', (req, res) => {
  res.json(filmes);
});

app.listen(PORT, () => {
  console.log(`✅ Servidor rodando na porta ${PORT}`);
});