const API_URL = 'http://localhost:3001/api';

const listaContainer = document.getElementById('lista-itens');
const totalGosteiSpan = document.getElementById('total-gostei');
const totalNaoGosteiSpan = document.getElementById('total-naogostei');

async function fetchItens() {
  const res = await fetch(`${API_URL}/itens`);
  return res.json();
}

async function fetchTotais() {
  const res = await fetch(`${API_URL}/votos/totais`);
  return res.json();
}

async function votar(id, tipo) {
  await fetch(`${API_URL}/itens/${id}/voto`, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({ tipo }),
  });
  await refresh();
}

function criarItemHTML(item) {
  const div = document.createElement('div');
  div.classList.add('item');
  div.innerHTML = `
    <img src="${item.imagem}" alt="${item.titulo}" />
    <h3>${item.titulo}</h3>
    <p class="genero">${item.genero}</p>
    <p class="descricao">${item.descricao || ''}</p>
    <div class="votos">
      <span>Gostei: ${item.gostei}</span>
      <span>Não Gostei: ${item.naogostei}</span>
    </div>
    <div class="botoes-voto">
      <button class="btn-neon" data-id="${item.id}" data-tipo="gostei">GOSTEI</button>
      <button class="btn-neon" data-id="${item.id}" data-tipo="naogostei">NÃO GOSTEI</button>
    </div>
  `;
  return div;
}

async function refresh() {
  const itens = await fetchItens();
  listaContainer.innerHTML = '';
  itens.forEach(item => {
    const itemDiv = criarItemHTML(item);
    listaContainer.appendChild(itemDiv);
  });

  const totais = await fetchTotais();
  totalGosteiSpan.textContent = totais.totalGostei;
  totalNaoGosteiSpan.textContent = totais.totalNaoGostei;

  // Adicionar eventos de clique para votar
  document.querySelectorAll('.botoes-voto button').forEach(btn => {
    btn.onclick = async () => {
      const id = btn.getAttribute('data-id');
      const tipo = btn.getAttribute('data-tipo');
      await votar(id, tipo);
    };
  });
}

refresh();