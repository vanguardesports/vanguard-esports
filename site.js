
(() => {
  const links = [
    ["Главная", "index.html"],
    ["Составы", "teams.html"],
    ["Матчи", "matches.html"],
    ["Статистика", "statistics.html"],
    ["Игроки", "players.html"],
    ["Новости", "news.html"],
    ["Награды", "awards.html"],
    ["О нас", "about.html"],
    ["Контакты", "contacts.html"]
  ];

  const currentPage = location.pathname.split("/").pop() || "index.html";

  const header = document.querySelector("header");

  if (header) {
    const newHeader = document.createElement("header");
    newHeader.className = "header";

    newHeader.innerHTML = `
      <div class="container header-inner">
        <a href="index.html" class="logo" aria-label="Vanguard Esports — главная">
          <span class="logo-mark">VT</span>
          <span class="logo-text">
            VANGUARD<small>ESPORTS</small>
          </span>
        </a>

        <button class="menu-toggle" id="menuToggle"
          type="button" aria-label="Открыть меню"
          aria-expanded="false" aria-controls="navigation">
          <span></span><span></span><span></span>
        </button>

        <nav class="navigation" id="navigation" aria-label="Основная навигация">
          ${links.map(([label, url]) => `
            <a href="${url}"
              ${currentPage === url ? 'class="active" aria-current="page"' : ""}>
              ${label}
            </a>
          `).join("")}
        </nav>
      </div>
    `;

    header.replaceWith(newHeader);

    const menuToggle = newHeader.querySelector("#menuToggle");
    const navigation = newHeader.querySelector("#navigation");

    menuToggle.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Закрыть меню" : "Открыть меню"
      );
    });

    navigation.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuToggle.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Открыть меню");
      });
    });
  }

  const footer = document.querySelector("footer");

  if (footer) {
    const newFooter = document.createElement("footer");
    newFooter.className = "footer";

    newFooter.innerHTML = `
      <div class="container">
        <div class="footer-main">
          <a href="index.html" class="logo">
            <span class="logo-mark">VT</span>
            <span class="logo-text">
              VANGUARD<small>ESPORTS</small>
            </span>
          </a>

          <p>MORE THAN A TEAM.</p>

          <nav class="footer-nav" aria-label="Навигация в подвале">
            ${links.map(([label, url]) => `
              <a href="${url}">${label}</a>
            `).join("")}
          </nav>
        </div>

        <div class="footer-bottom">
          <span>© 2026 Vanguard Esports. Все права защищены.</span>
          <span>MORE THAN A TEAM.</span>
        </div>
      </div>
    `;

    footer.replaceWith(newFooter);
  }
})();
