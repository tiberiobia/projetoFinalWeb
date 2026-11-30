# 🌐  — Projeto Final de Programação Web


>**Curso:** Software Developer (CESAE Digital)
>**Módulo:** Programação Web (HTML, CSS, Bootstrap 5.3 e JavaScript)
>**Formador:** Francisco Perez

=====================================================================

# Links Oficiais do Projeto
* **GitHub Pages (Site Publicado):** 
* **Repositório GitHub:**

=====================================================================

# Equipe e Atribuição de Papéis

**Beatriz Tiberio** | **Líder de Equipa**| Gestão de tarefas, relatórios, coordenação, configuração do Git, `README.md` e desenvolvimento de `home.html`
**Ana**| **Developer**| Desenvolvimento da página `catalogue.html` e lógica JS do catálogo.
**Joel**| **Developer**| Desenvolvimento da página `news.html` e `contact.html` incluindo a validação do formulário.
**Nuno**| **Developer**| Desenvolvimento da página `about.html` e `faq.html`

=====================================================================

# Estrutura das Páginas do Website

O projeto é constituído por **6 páginas estáticas**com cabeçalho (`<header>` / `<nav>`) e rodapé (`<footer>`) unificados e responsivos:

1. **`home.html`(inicio)**: Faixa de abertura (*hero section*), 
2. **`catalogue.html`(Catálogo)**: 
3. **`news.htm`(Noticias)**: 
4. **`contact.html`(Contacto)**: 
5. **`about.html`(Sobre Nós)**: 
6. **`faq.html`(Perguntas frequentes)**: 

=====================================================================

# Funcionalidades JavaScript

o javascript foi construido em paginas individuas para cada pagina html

- **F1 · catálogo criado por JavaScript (mínimo 8 itens)
- **F2 · filtro por categoria e pesquisa por texto
- **F3 · formulário com erros e sucesso (is-invalid / is-valid)
- **F4 · Modo Escuro (Dark Mode):** Alternador no menu de navegação que ativa/desativa a classe `.dark-mode` 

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
│   └── home.html 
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
└── README.md


```
### 📷 Fontes das Imagens e Créditos

As imagens utilizadas no página news foram retiradas da plataforma [Unsplash](https://unsplash.com) (banco de imagens livres de direitos autorais) e armazenadas na pasta `assets/`:

1. **`assets/bootcamp.jpeg`**
   * **Utilização:** Página de Notícias (`news.html`) — Carrossel (Slide 1) e Card da Notícia 1 (*Bootcamp Full-Stack*)
   * **Origem:** [https://images.unsplash.com/photo-1517694712202-14dd9538aa97](https://images.unsplash.com/photo-1517694712202-14dd9538aa97)

2. **`assets/workshop.jpeg`**
   * **Utilização:** Página de Notícias (`news.html`) — Carrossel (Slide 3) e Card da Notícia 2 (*Workshop IA Generativa*)
   * **Origem:** [https://images.unsplash.com/photo-1531482615713-2afd69097998](https://images.unsplash.com/photo-1531482615713-2afd69097998)

3. **`assets/equipa.jpeg`**
   * **Utilização:** Página de Notícias (`news.html`) — Carrossel (Slide 2) e Card da Notícia 3 (*Hackathon &amp; Parcerias*)
   * **Origem:** [https://images.unsplash.com/photo-1522071820081-009f0129c71c](https://images.unsplash.com/photo-1522071820081-009f0129c71c)

*(Nota: A página de **Contacto (`contact.html`)** é composta por elementos estruturais do Bootstrap e formulários, não recorrendo a imagens).*

```
#### Créditos catálogo

As imagens utilizadas na página do catálogo são da autoria de [Growtika](https://unsplash.com/@growtika), foram retiradas da plataforma [Unsplash](https://unsplash.com) (Licença Unsplash) e armazenadas na pasta `assets/`:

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

### 📚 Bibliotecas

* [Bootstrap Icons](https://icons.getbootstrap.com) — ícones, licença MIT