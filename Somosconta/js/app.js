
const header = document.querySelector("[data-site-header]");

if (header) {
  header.innerHTML = `
    <div class="topline">
      <div class="container topline-inner">
        <span>Formação que transforma competências em oportunidades.</span>
        <span class="topline-contact">Angola · Formação e capacitação profissional</span>
      </div>
    </div>

    <div class="container nav-wrap">
      <a class="brand" href="index.html" aria-label="SOMOSCONTA - página inicial">
        <span class="brand-mark">S</span>
        <span class="brand-name">
          SOMOS<span>CONTA</span>
          <small>FORMAÇÃO &amp; DESENVOLVIMENTO</small>
        </span>
      </a>

      <button class="menu-toggle" aria-label="Abrir menu" aria-expanded="false">☰</button>

      <nav class="main-nav" aria-label="Navegação principal">
        <a href="index.html">Início</a>
        <a href="sobre.html">Sobre nós</a>

        <div class="nav-dropdown">
          <button type="button">Formações ▾</button>
          <div class="dropdown-menu">
            <a href="tecnologia.html">Tecnologia e Informática</a>
            <a href="gestao.html">Gestão e Negócio</a>
            <a href="desenvolvimento.html">Desenvolvimento Profissional</a>
          </div>
        </div>

        <a href="formadores.html">Formadores</a>
        <a href="precos.html">Preços</a>
        <a href="contactos.html">Contactos</a>
        <a class="nav-cta" href="inscricoes.html">Inscrever-me</a>
      </nav>
    </div>
  `;

  const toggle = header.querySelector(".menu-toggle");
  const nav = header.querySelector(".main-nav");

  toggle?.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
}

const footer = document.querySelector("[data-site-footer]");

if (footer) {
  footer.innerHTML = `
    <div class="container footer-grid">
      <div>
        <a class="brand footer-brand" href="index.html">
          <span class="brand-mark">S</span>
          <span class="brand-name">
            SOMOS<span>CONTA</span>
            <small>FORMAÇÃO &amp; DESENVOLVIMENTO</small>
          </span>
        </a>
        <p>Capacitar pessoas, fortalecer negócios e aproximar talentos das oportunidades.</p>
      </div>

      <div>
        <h3>Áreas de formação</h3>
        <a href="tecnologia.html">Tecnologia e Informática</a>
        <a href="gestao.html">Gestão e Negócio</a>
        <a href="desenvolvimento.html">Desenvolvimento Profissional</a>
      </div>

      <div>
        <h3>Informações</h3>
        <a href="sobre.html">Sobre a SOMOSCONTA</a>
        <a href="formadores.html">Formadores</a>
        <a href="inscricoes.html">Inscrições</a>
        <a href="precos.html">Preços dos cursos</a>
        <a href="contactos.html">Contactos</a>
      </div>

      <div>
        <h3>Fale connosco</h3>
        <p>Preencha o formulário de contacto para solicitar informações sobre cursos e calendários.</p>
        <a class="footer-admin" href="login-admin.html">Acesso administrativo</a>
      </div>
    </div>

    <div class="footer-bottom">
      <div class="container">
        © <span id="year"></span> SOMOSCONTA. Todos os direitos reservados.
        <span>Feito para aprender, crescer e avançar.</span>
      </div>
    </div>
  `;

  footer.querySelector("#year").textContent = new Date().getFullYear();
}

document.querySelectorAll("[data-year]").forEach(el => {
  el.textContent = new Date().getFullYear();
});

const slides = [...document.querySelectorAll(".hero-slide")];

if (slides.length > 1) {
  let active = 0;
  const dots = document.querySelector(".hero-dots");

  if (dots) {
    dots.innerHTML = slides.map((_, i) => `
      <button
        aria-label="Ver slide ${i + 1}"
        class="${i === 0 ? "active" : ""}"
        data-slide="${i}">
      </button>
    `).join("");

    dots.addEventListener("click", event => {
      const button = event.target.closest("[data-slide]");
      if (button) showSlide(Number(button.dataset.slide));
    });
  }

  function showSlide(index) {
    active = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === active);
    });

    dots?.querySelectorAll("button").forEach((dot, i) => {
      dot.classList.toggle("active", i === active);
    });
  }

  setInterval(() => showSlide(active + 1), 5500);
}

document.querySelectorAll("[data-current-year]").forEach(el => {
  el.textContent = new Date().getFullYear();
});
