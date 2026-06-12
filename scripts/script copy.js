// Elementos do DOM que vamos usar
// Botão que alterna o tema (deve ter id="botao-tema" no HTML)
const botao = document.getElementById('botao-tema');
// Referência ao elemento <body> para alternar a classe de tema
const body = document.body;

// --- Persistência do tema ---
// Lê a preferência salva no localStorage (string 'escuro' ou 'claro' ou null)
const temasalvo = localStorage.getItem('tema');
// Aplica o tema salvo ao carregar a página. A expressão retorna true/false.
temaEscuro(temasalvo === 'escuro');

// Função para alternar entre tema claro e escuro
function temaEscuro(tipo) {
  if (tipo == true) {
    // Adiciona a classe 'escuro' ao body — o CSS deve definir os estilos
    body.classList.add('escuro');
    // Muda o ícone do botão para indicar que agora está no tema escuro
    botao.innerHTML = '<i class="fa-solid fa-sun"></i>';
  } else {
    // Remove a classe para voltar ao tema claro
    body.classList.remove('escuro');
    // Muda o ícone do botão para indicar que agora está no tema claro
    botao.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }
}

// Quando o usuário clica no botão, alternamos a classe e salvamos a preferência
botao.addEventListener('click', () => {
  // toggle adiciona/remove a classe e retorna true se a classe ficou presente
  const isescuro = body.classList.toggle('escuro');
  // Atualiza o ícone conforme o estado atual
  temaEscuro(isescuro);
  // Salva no localStorage como string para persistir entre recarregamentos
  localStorage.setItem('tema', isescuro ? 'escuro' : 'claro');
});

// --- Scroll suave para links de navegação ---
// Seleciona todos os links dentro de #menu que tenham a classe .link
const navLinks = document.querySelectorAll('#menu ul a.link');
navLinks.forEach(link => {
  // Para cada link, interceptamos o clique para fazer um scroll animado
  link.addEventListener('click', function(e) {
    // Evita o comportamento padrão de pular para o anchor
    e.preventDefault();
    // Lê o atributo href (ex: '#sobre') e busca o elemento alvo no DOM
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      // Se houver um header fixo, compensamos sua altura para não cobrir o conteúdo
      const headerHeight = document.querySelector('header').offsetHeight;
      // Calcula a posição final subtraindo a altura do header e um espaçamento extra
      const targetPosition = target.offsetTop - headerHeight - 20;
      // Rola a janela suavemente até a posição calculada
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});