// Aplica o tema guardado logo ao abrir a página 
const savedTheme = localStorage.getItem("theme") || (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
document.documentElement.setAttribute("data-bs-theme", savedTheme);

// Clique no botão de tema 
document.addEventListener("click", function (event) {
    const btn = event.target.closest("#themeToggle");// Verifica se o botão existe
    if (!btn) return;

    const html = document.documentElement;
    const currentTheme = html.getAttribute("data-bs-theme");// Alterna entre os temas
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
    const basePath = isSubpage ? "../" : "";// Define o caminho base para os ficheiros HTML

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
    function loadComponent(elementId, fileName, callback) {
        const element = document.getElementById(elementId);
        if (!element) return;

        // Procura o ficheiro na pasta html/ ou na raiz, dependendo de onde a página está
        const candidatePaths = [
            `${basePath}html/${fileName}`,
            `${basePath}${fileName}`
        ];

        function tryFetch(index) {// Tenta carregar o ficheiro a partir dos caminhos candidatos
            if (index >= candidatePaths.length) {
                console.error("Erro ao carregar componente:", fileName);
                return;
            }

            fetch(candidatePaths[index])
                .then((response) => {// Verifica se a resposta é válida
                    if (!response.ok) throw new Error("HTTP " + response.status);
                    return response.text();
                })
                .then((data) => {// Insere o conteúdo no elemento e corrige os links relativos
                    element.innerHTML = data;
                    fixRelativeLinks(element);
                    if (callback) callback(element);
                })
                .catch(() => tryFetch(index + 1));
        }

        tryFetch(0);// Inicia a tentativa de carregamento do ficheiro
    }

    // Carrega o Header
    loadComponent("header-placeholder", "header.html", function (headerEl) { //FUNÇÃO DE CALLBACK APÓS O CARREGAMENTO DO HEADER
        const btn = document.getElementById("themeToggle");
        const currentTheme = document.documentElement.getAttribute("data-bs-theme");// Atualiza o botão de tema com base no tema atual
        updateThemeButton(btn, currentTheme);

        // Destaca o link ativo no menu
        const currentPage = window.location.pathname.split("/").pop() || "index.html";
        headerEl.querySelectorAll(".nav-link").forEach((link) => {
            link.classList.remove("active");
            const href = link.getAttribute("href");
            if (href && href.endsWith(currentPage)) {
                link.classList.add("active");
            }
        });
    });

    // Carrega o Footer
    loadComponent("footer-placeholder", "footer.html");
});
