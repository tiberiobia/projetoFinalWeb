# 🌐 Kora Tech — Projeto Final de Programação Web


>**Curso:** Software Developer (CESAE Digital)
>**Módulo:** Programação Web (HTML, CSS, Bootstrap 5.3 e JavaScript)
>**Formador:** Francisco Perez

=====================================================================

# Links Oficiais do Projeto
* **GitHub Pages (Site Publicado):** https://tiberiobia.github.io/projetoFinalWeb/
* **Repositório GitHub:**https://github.com/tiberiobia/projetoFinalWeb

=====================================================================

# Equipe e Atribuição de Papéis

**Beatriz Tiberio** | **Líder de Equipa**| Gestão de tarefas, relatórios, coordenação, configuração do Git, `README.md` e desenvolvimento de `home.html`
**Ana**| **Developer**| Desenvolvimento da página `catalogue.html` e lógica JS do catálogo.
**Joel**| **Developer**| Desenvolvimento da página `news.html` e `contact.html` incluindo a validação do formulário.
**Nuno**| **Developer**| Desenvolvimento da página `about.html` e `faq.html`

=====================================================================

# Estrutura das Páginas do Website

O site conta com cabeçalho (`<header>` / `<nav>`) e rodapé (`<footer>`) consistentes e responsivos:
1. **`index.html` (Início):** Apresentação da escola, faixa de abertura (*hero*), números da escola e carrossel de cursos em destaque.
2. **`html/catalogue.html` (Catálogo):** Catálogo dinâmico de 8 cursos renderizado via JavaScript, com pesquisa por texto e filtro por categoria.
3. **`html/news.html` (Notícias):** Carrossel de destaques e grelha de notícias/eventos com componentes Bootstrap.
4. **`html/contact.html` (Contacto):** Informações de contacto e formulário validado com JavaScript e feedback visual Bootstrap.
5. **`about.html`(Sobre Nós)**: 
6. **`html/faq.html` (Perguntas Frequentes):** Acordeão interativo com perguntas e respostas frequentes. 

=====================================================================

# Funcionalidades JavaScript

O código JavaScript está organizado em ficheiros modulares dentro de `js/` e utiliza `defer`:

- **F1 · Catálogo dinâmico:** Criação de cartões a partir do array `courses` (8 cursos) com `createElement`, `textContent` e `append`.
- **F2 · Pesquisa e filtro:** Pesquisa por texto e filtragem por categoria em tempo real (`input` e `change`).
- **F3 · Validação de formulário:** Validação dos campos de contacto com `novalidate`, classes `is-valid` e `is-invalid` e mensagens de estado.
- **F4 · Tema Claro / Escuro:** Alternância de tema (`data-bs-theme` em `light` / `dark`) persistida em `localStorage`.

=====================================================================

# Requisitos Técnicos e Boas Práticas

- **HTML5 Semântico:** Uso rigoroso de `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` e `<footer>`. Apenas **um único `<h1>` por página** e atributo `alt` em todas as imagens.
- **Layout e Estilos:** Construído com a grelha responsiva do **Bootstrap 5.3**. O ficheiro `css/global.css` é reservado exclusivamente para a identidade visual (cores e fontes), sem qualquer estilo em linha (`style=""`).
- **Responsividade:** Testado e validado nas resoluções de **375px, 768px e 1280px** sem ocorrência de barra de *scroll* horizontal.
- **Repositório Git:** Commits individuais e frequentes realizados por todos os elementos da equipa.

=====================================================================

# Estrutura de Pastas do Repositório

projetoFinalWeb/ 
├── html/
│   └── header.html
│   └── footer.html
│   └── catalogue.html 
│   └── about.html 
│   └── news.html 
│   └── contact.html 
├── css/ 
│   └── global.css 
├── js/ 
│   └── main.js 
│   └── home.js 
│   └── catalogue.js 
│   └── about.js
│   └── news.js 
│   └── contact.js
├── assets/ 
│    └── (imagens do site)
├── index.html 
└── README.md


=====================================================================
# Fontes das Imagens e Créditos
As imagens utilizadas encontram-se na pasta assets/ e provêm do Unsplash (licença gratuita/Unsplash):

**Index (html/index.html)**
1. **`assets/imagem-home.jpg`**
   * **Utilização:** Página Inicial (`index.html`) — hero section
   * **Origem:** [https://unsplash.com/pt-br/fotografias/tres-pessoas-sentadas-em-frente-a-mesa-rindo-juntas-g1Kr4Ozfoac]
   
**Notícias (html/news.html)**
1. **`assets/bootcamp.jpeg`**
   * **Utilização:** Página de Notícias (`news.html`) — Carrossel (Slide 1) e Card da Notícia 1 (*Bootcamp Full-Stack*)
   * **Origem:** [https://images.unsplash.com/photo-1517694712202-14dd9538aa97](https://images.unsplash.com/photo-1517694712202-14dd9538aa97)

2. **`assets/workshop.jpeg`**
   * **Utilização:** Página de Notícias (`news.html`) — Carrossel (Slide 3) e Card da Notícia 2 (*Workshop IA Generativa*)
   * **Origem:** [https://images.unsplash.com/photo-1531482615713-2afd69097998](https://images.unsplash.com/photo-1531482615713-2afd69097998)

3.`assets/equipa.jpeg`**
   * **Utilização:** Página de Notícias (`news.html`) — Carrossel (Slide 2) e Card da Notícia 3 (*Hackathon &amp; Parcerias*)
   * **Origem:** [https://images.unsplash.com/photo-1522071820081-009f0129c71c](https://images.unsplash.com/photo-1522071820081-009f0129c71c)

*


 **Catalogo (html/catalogue.html)**

1. **`assets/growtika-EEaE5_mx8Rw-unsplash.jpg`**
   * **Utilização:** Página do Catálogo (`catalogue.html`) — Card do curso *Arqueologia da Abstração*
   * **Origem:** [https://unsplash.com/photos/EEaE5_mx8Rw](https://unsplash.com/photos/EEaE5_mx8Rw)

2. **`assets/growtika-8z9YLbQhxvE-unsplash.jpg`**
   * **Utilização:** Página do Catálogo (`catalogue.html`) — Card do curso *Aikido para Pedidos de Última Hora*
   * **Origem:** [https://unsplash.com/photos/8z9YLbQhxvE](https://unsplash.com/photos/8z9YLbQhxvE)

3. **`assets/growtika-pOWw4jJxKO8-unsplash.jpg`**
   * **Utilização:** Página do Catálogo (`catalogue.html`) — Card do curso *Skills Transumanas: Versão 2.0 de Ti*
   * **Origem:** [https://unsplash.com/photos/pOWw4jJxKO8](https://unsplash.com/photos/pOWw4jJxKO8)

4. **`assets/growtika-0_SXOMJnhqI-unsplash.jpg`**
   * **Utilização:** Página do Catálogo (`catalogue.html`) — Card do curso *Observabilidade ou: Onde Está o Wally?*
   * **Origem:** [https://unsplash.com/photos/0_SXOMJnhqI](https://unsplash.com/photos/0_SXOMJnhqI)

5. **`assets/growtika-Mw3SqzUt_WM-unsplash.jpg`**
   * **Utilização:** Página do Catálogo (`catalogue.html`) — Card do curso *Quem Testa os Testes?*
   * **Origem:** [https://unsplash.com/photos/Mw3SqzUt_WM](https://unsplash.com/photos/Mw3SqzUt_WM)

6. **`assets/growtika-hFVYuJ-Eqjs-unsplash.jpg`**
   * **Utilização:** Página do Catálogo (`catalogue.html`) — Card do curso *Git Blame: Uma Série Forense*
   * **Origem:** [https://unsplash.com/photos/hFVYuJ-Eqjs](https://unsplash.com/photos/hFVYuJ-Eqjs)

7. **`assets/growtika-sTbhw3_IUd4-unsplash.jpg`**
   * **Utilização:** Página do Catálogo (`catalogue.html`) — Card do curso *Programar a Dois com um Fantasma*
   * **Origem:** [https://unsplash.com/photos/sTbhw3_IUd4](https://unsplash.com/photos/sTbhw3_IUd4)

8. **`assets/growtika-ZfVyuV8l7WU-unsplash.jpg`**
   * **Utilização:** Página do Catálogo (`catalogue.html`) — Card do curso *A Documentação que Ninguém Leu (Até Agora)*
   * **Origem:** [https://unsplash.com/photos/ZfVyuV8l7WU](https://unsplash.com/photos/ZfVyuV8l7WU)

### Bibliotecas

* [Bootstrap Icons](https://icons.getbootstrap.com) — ícones, licença MIT