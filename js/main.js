// main.js - Lógica da página de Cadastro (index.html)

const CHAVE_STORAGE = 'cinematch-filmes';

class Filme {
  constructor(titulo, genero, duracao, nota, capa, youtubeId) {
    this.id = Date.now();
    this.titulo = titulo;
    this.genero = genero;
    this.duracao = Number(duracao);
    this.nota = Number(nota);
    this.capa = capa;
    this.youtubeId = youtubeId;
  }
}

function obterFilmesSalvos() {
  const dados = localStorage.getItem(CHAVE_STORAGE);
  return dados ? JSON.parse(dados) : [];
}

function salvarFilme(filme) {
  const filmes = obterFilmesSalvos();
  filmes.push(filme);
  localStorage.setItem(CHAVE_STORAGE, JSON.stringify(filmes));
}

const formFilme = document.getElementById('form-filme');
const mensagemSucesso = document.getElementById('mensagem-sucesso');

formFilme.addEventListener('submit', function (evento) {
  evento.preventDefault();

  const titulo = document.getElementById('titulo').value.trim();
  const genero = document.getElementById('genero').value.trim();
  const duracao = document.getElementById('duracao').value;
  const nota = document.getElementById('nota').value;
  const capa = document.getElementById('capa').value.trim();
  const youtubeId = document.getElementById('youtubeId').value.trim();

  const novoFilme = new Filme(titulo, genero, duracao, nota, capa, youtubeId);
  salvarFilme(novoFilme);

  formFilme.reset();

  mensagemSucesso.textContent = `"${novoFilme.titulo}" foi adicionado à sua videoteca!`;
  setTimeout(() => {
    mensagemSucesso.textContent = '';
  }, 4000);
});
