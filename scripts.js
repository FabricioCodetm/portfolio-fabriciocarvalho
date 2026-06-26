// espera a pagina carregar antes de rodar o codigo
document.addEventListener('DOMContentLoaded', function() {

  // alterna entre tema claro e escuro
  var btnTema = document.getElementById('btn-tema');
  var temaEscuro = true;

  btnTema.addEventListener('click', function() {
    temaEscuro = !temaEscuro;
    document.body.classList.toggle('tema-claro', !temaEscuro);
    btnTema.textContent = temaEscuro ? '☀ claro' : '🌙 escuro';
  });

  // abre e fecha o menu no celular
  var menuMobileBtn = document.getElementById('menu-mobile-btn');
  var menuNav = document.getElementById('menu-nav');

  menuMobileBtn.addEventListener('click', function() {
    var estaAberto = menuNav.classList.toggle('aberto');
    menuMobileBtn.classList.toggle('aberto', estaAberto);
    menuMobileBtn.setAttribute('aria-expanded', String(estaAberto));
  });

  // fecha o menu ao clicar em qualquer link
  menuNav.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', function() {
      menuNav.classList.remove('aberto');
      menuMobileBtn.classList.remove('aberto');
      menuMobileBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // marca o link do menu como ativo conforme a secao visivel na tela
  var secoes = document.querySelectorAll('section.secao');
  var itensMenu = document.querySelectorAll('.menu-item');

  var observador = new IntersectionObserver(function(entradas) {
    entradas.forEach(function(entrada) {
      if (entrada.isIntersecting) {
        itensMenu.forEach(function(item) { item.classList.remove('ativo'); });
        var id = entrada.target.getAttribute('id');
        var itemAtivo = document.querySelector('.menu-item[href="#' + id + '"]');
        if (itemAtivo) itemAtivo.classList.add('ativo');
      }
    });
  }, { threshold: 0.4 });

  secoes.forEach(function(secao) { observador.observe(secao); });

});