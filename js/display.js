// display.js - Lógica da página da Videoteca (catalogo.html)

const CHAVE_STORAGE = 'cinematch-filmes';

const listaFilmes = document.getElementById('lista-filmes');
const mensagemVazio = document.getElementById('vazio');

function obterFilmesSalvos() {
  const dados = localStorage.getItem(CHAVE_STORAGE);
  return dados ? JSON.parse(dados) : [];
}

function removerFilme(id) {
  const filmes = obterFilmesSalvos().filter((filme) => filme.id !== id);
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(filmes));
  renderizarFilmes();
}

function criarCardFilme(filme) {
  const card = document.createElement('article');
  card.className = 'card';

  card.innerHTML = `
    <img src="${filme.capa}" alt="Capa do filme ${filme.titulo}" class="card-capa">
    <div class="card-conteudo">
      <h3 class="card-titulo" title="${filme.titulo}">${filme.titulo}</h3>
      <p class="card-genero">${filme.genero}</p>
      <div class="card-info">
        <span>⏱ ${filme.duracao} min</span>
        <span>⭐ ${filme.nota}</span>
      </div>
      <div class="card-trailer">
        <iframe
          src="https://www.youtube.com/embed/${filme.youtubeId}"
          title="Trailer de ${filme.titulo}"
          allowfullscreen
          loading="lazy">
        </iframe>
      </div>
      <button class="btn-remover" data-id="${filme.id}">Remover</button>
    </div>
  `;

  return card;
}

function renderizarFilmes() {
  const filmes = obterFilmesSalvos();

  listaFilmes.innerHTML = '';

  if (filmes.length === 0) {
    mensagemVazio.hidden = false;
  } else {
    mensagemVazio.hidden = true;
    filmes.forEach((filme) => {
      listaFilmes.appendChild(criarCardFilme(filme));
    });
  }

  atualizarEstatisticas(filmes);
}

function atualizarEstatisticas(filmes) {
  const totalFilmes = filmes.length;

  const totalMinutos = filmes.reduce((soma, filme) => soma + filme.duracao, 0);
  const totalHoras = (totalMinutos / 60).toFixed(1);

  const mediaNotas = totalFilmes > 0
    ? (filmes.reduce((soma, filme) => soma + filme.nota, 0) / totalFilmes).toFixed(1)
    : 0;

  document.getElementById('total-filmes').textContent = totalFilmes;
  document.getElementById('total-minutos').textContent = totalMinutos;
  document.getElementById('total-horas').textContent = totalHoras;
  document.getElementById('media-notas').textContent = mediaNotas;
}

listaFilmes.addEventListener('click', (evento) => {
  if (evento.target.classList.contains('btn-remover')) {
    const id = Number(evento.target.dataset.id);
    removerFilme(id);
  }
});

renderizarFilmes();
