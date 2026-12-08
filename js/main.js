
// Aplica o tema guardado logo ao abrir a página 
const savedTheme = localStorage.getItem("theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
document.documentElement.setAttribute("data-bs-theme", savedTheme);

// clique no botão de tema 
document.addEventListener("click", function (event) {
    const btn = event.target.closest("#themeToggle");
    if (!btn) return;

    const html = document.documentElement;
    const currentTheme = html.getAttribute("data-bs-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    html.setAttribute("data-bs-theme", nextTheme);
    localStorage.setItem("theme", nextTheme);
    updateThemeButton(btn, nextTheme);
});

// Função auxiliar para atualizar o texto e acessibilidade do botão
function updateThemeButton(btn, theme) {
    if (!btn) return;
    const isDark = theme === "dark";
    btn.textContent = isDark ? "☀️ Claro" : "🌙 Escuro";
    btn.setAttribute("aria-label", 
        isDark ? "Mudar para modo claro" : "Mudar para modo escuro");
}

// Carrega o Header e o Footer
document.addEventListener("DOMContentLoaded", function () {
    const isSubpage = window.location.pathname.includes("/html/");
    const basePath = isSubpage ? "../" : "";
    // Função para corrigir links relativos no Header e Footer
    function fixRelativeLinks(container) {
    if (!isSubpage) {
      container.querySelectorAll("a[href]").forEach((link) => {
        const href = link.getAttribute("href");
        if (href && href.startsWith("../html/")) {
          link.setAttribute("href", href.replace("../html/", "html/"));
        } else if (href === "../index.html") {
          link.setAttribute("href", "index.html");
        }
      });
    }
  }
    // Função para carregar um componente HTML
    function loadComponent(elementId, filePath, callback) {
        const element = document.getElementById(elementId);
        if (!element) return;
        // Se header.html / footer.html estiverem em html/ ou na raiz, tenta o caminho esperado
        const candidatePaths = [
        `${basePath}html/${filePath}`,
        `${basePath}${filePath}`,
        ];

        function tryFetch(index) {
        if (index >= candidatePaths.length) {
            console.error("Erro ao carregar componente:", filePath);
            return;
        }

        fetch(candidatePaths[index])
            .then((response) => {
            if (!response.ok) throw new Error("HTTP " + response.status);
            return response.text();
            })
            .then((data) => {
            element.innerHTML = data;
            fixRelativeLinks(element);
            if (callback) callback(element);
            })
            .catch(() => tryFetch(index + 1));
        }

        tryFetch(0);
    }

        

    // Carrega o Header
    loadComponent("header-placeholder", "html/header.html", function (headerEl) {
        const btn = document.getElementById("themeToggle");
        const currentTheme = document.documentElement.getAttribute("data-bs-theme");
        updateThemeButton(btn, currentTheme);

        // Destaca o link ativo no menu
        const currentPage = window.location.pathname.split("/").pop() || "home.html";
        headerEl.querySelectorAll(".nav-link").forEach((link) => {
            link.classList.remove("active");
            const href = link.getAttribute("href");
            if (href && href.endsWith(currentPage)) {
                link.classList.add("active");
            }
        });
    });

    // Carrega o Footer
    loadComponent("footer-placeholder", "html/footer.html");
});
