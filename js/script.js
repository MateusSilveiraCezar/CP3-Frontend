document.addEventListener('DOMContentLoaded', function() {
    // Adiciona um evento de envio ao formulário
    document.getElementById('form-declaracao').addEventListener('submit', function(event) {
      event.preventDefault(); // Previne o comportamento padrão do formulário
  
      // Chama a função para gerar a declaração
      gerarDeclaracao();
    });
  });
  
  // Função para gerar a declaração
  function gerarDeclaracao() {
      const nome = document.getElementById('nome').value;
      const cidade = document.getElementById('cidade').value;
      const profissao = document.getElementById('profissao').value;
      const idade = document.getElementById('idade').value;
      const email = document.getElementById('email').value;
    
      const declaracao = `Eu, ${nome}, sou da cidade de ${cidade}, tenho ${idade} anos e sou ${profissao}. Meu email é ${email}.`;
      document.getElementById('declaracao-texto').textContent = declaracao;
  }
    
  // Função para os botões - clássico - moderno - esporte
  function alterarEstilo(estilo) {
      const body = document.querySelector('body');
      switch (estilo) {
        case 'classico':
          body.style.color = '#828282';
          body.style.fontFamily = '"Merriweather", serif';
          body.style.backgroundColor = '#f4f4f4';
          break;
        case 'moderno':
          body.style.color = '#fff';
          body.style.fontFamily = 'Helvetica, Arial, sans-serif';
          body.style.backgroundColor = '#333';
          break;
        case 'esporte':
          body.style.color = '#000000';
          body.style.fontFamily = '"Dancing Script", cursive';
          body.style.backgroundColor = '#CD0000';
          break;
        default:
          break;
      }
  }
    
  // Função para alterar as imagens quando clicar no texto da lista
  function mudarImagem(item) {
      const imagemDiv = document.getElementById('imagem');
      switch (item) {
        case 'ferrari':
          imagemDiv.style.backgroundImage = "url('https://tse1.mm.bing.net/th?id=OIP.bGGzkLlMCeToemPsjvTJogEpDS&pid=Api&P=0&h=180')";
          break;
        case 'mercedes':
          imagemDiv.style.backgroundImage = "url('https://tse1.mm.bing.net/th?id=OIP.wU5HTdGnrEjsvAm3UZ_1HQHaEK&pid=Api&P=0&h=180')";
          break;
        case 'lamborghini':
          imagemDiv.style.backgroundImage = "url('https://tse1.mm.bing.net/th?id=OIP.04fJhiuuXbOUwPq1tKhNCwHaEo&pid=Api&P=0&h=180')";
          break;
        case 'porsche':
          imagemDiv.style.backgroundImage = "url('https://tse3.mm.bing.net/th?id=OIP.T38vjGnonVmu5CDSZBTF7wHaEL&pid=Api&P=0&h=180')";
          break;
        case 'bmw':
          imagemDiv.style.backgroundImage = "url('https://tse3.mm.bing.net/th?id=OIP.mnUlgvvrUntJ3vND8av7mwHaEK&pid=Api&P=0&h=180')";
          break;
        case 'audi':
          imagemDiv.style.backgroundImage = "url('https://tse3.mm.bing.net/th?id=OIP.MI0rJ_466uC6lY8jt1-gOwHaEo&pid=Api&P=0&h=180')";
          break;
        case 'tesla':
          imagemDiv.style.backgroundImage = "url('https://tse3.mm.bing.net/th?id=OIP.7Belxp3btGYM3LgYeJv9yQHaEK&pid=Api&P=0&h=180')";
          break;
        case 'jaguar':
          imagemDiv.style.backgroundImage = "url('https://tse1.mm.bing.net/th?id=OIP.UICAeaGfNrgTMcsUPc_rTgHaE7&pid=Api&P=0&h=180')";
          break;
        case 'land rover':
          imagemDiv.style.backgroundImage = "url('https://tse1.mm.bing.net/th?id=OIP.LQHRpUl1gMVwwmwevrjQngHaEv&pid=Api&P=0&h=180')";
          break;
        case 'rolls royce':
          imagemDiv.style.backgroundImage = "url('https://tse1.mm.bing.net/th?id=OIP.yOEJojXccNPGq-5oJfoLzQHaEo&pid=Api&P=0&h=180')";
          break;
        default:
          break;
      }
  }