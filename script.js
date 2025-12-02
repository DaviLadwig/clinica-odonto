function toggleMenu() {
    const nav = document.getElementById("mobileNav");
    const burger = document.querySelector(".hamburger");

    nav.classList.toggle("active");
    burger.classList.toggle("open");
}

const menuBtn = document.querySelector(".menu-btn");
const menuMobile = document.querySelector(".menu-mobile");

menuBtn.addEventListener("click", () => {
    menuMobile.classList.toggle("active");
});


//ANIMAÇÃO POR CLASSE + SCROLL
(function () {
  const reveals = document.querySelectorAll('.reveal');

  if (!('IntersectionObserver' in window)) {
    // Fallback simples: mostra todos (evita sumir)
    reveals.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const ioOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px', // dispara um pouco antes do elemento chegar ao bottom
    threshold: 0.12 // 12% visível
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      const el = entry.target;

      if (entry.isIntersecting) {
        // se tiver delay, aplica inline style de transition-delay
        const delay = el.dataset.delay;
        if (delay) {
          el.style.transitionDelay = delay;
        }

        el.classList.add('is-visible');

        // se quiser que só ocorra uma vez (default), unobserve
        const once = el.dataset.once !== 'false'; // data-once="false" p/ repetir
        if (once) {
          obs.unobserve(el);
        } else {
          // se for repetir, remove delay após animação pra evitar efeitos colaterais
          setTimeout(() => {
            el.style.transitionDelay = '';
          }, parseFloat(getComputedStyle(el).transitionDuration) * 1000 + 50);
        }
      } else {
        // se o atributo data-once="false", remove a classe quando sair da viewport
        if (el.dataset.once === 'false') {
          el.classList.remove('is-visible');
        }
      }
    });
  }, ioOptions);

  reveals.forEach(el => observer.observe(el));
})();
