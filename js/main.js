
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
    btn.setAttribute("aria-label", isDark ? "Mudar para modo claro" : "Mudar para modo escuro");
}

// Carrega o Header e o Footer
document.addEventListener("DOMContentLoaded", function () {
    const isSubpage = window.location.pathname.includes("/html/");
    const basePath = isSubpage ? "../" : "";

    function loadComponent(elementId, filePath, callback) {
        const element = document.getElementById(elementId);
        if (!element) return;

        fetch(basePath + filePath)// fetch o arquivo HTML do componente
            .then((response) => {
                if (!response.ok) throw new Error("Erro ao carregar " + filePath);
                return response.text();
            })
            .then((data) => {// insere o conteúdo do componente no elemento
                element.innerHTML = data;
                if (callback) callback(element);// chama o callback se fornecido
            })
            .catch((error) => console.error(error));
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
