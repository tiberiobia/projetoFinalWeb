//ask if the text in window.location.pathname contains "/html/"  and save in const subpage
    const isSubpage = window.location.pathname.includes("/html/");
    //ask isSubpage
    const basePath = isSubpage ? "../" : "";
//once these lines have run, basePath lets you turn a path written from the root
//  into a path that works from whichever page is open.


//objecto> um curso inteiro
//array> uma lista de cursos

//obter: 1 item  array[0] --- testar
////obter: 1 facto - value of key -  array[0].facto
//fazer algo com cada array.forEach()
//filtrar so alguns array.filter( )
//contar array.lenght

const courses = [
  {
    name: "Arqueologia da Abstração",
    duration: "320 h",
    description:
      "Escavar código legado sem acordar a produção: datar commits, mapear dependências e decidir o que fazer com o comentário «não mexer».",
    category: "Documentação",
    image: "assets/growtika-EEaE5_mx8Rw-unsplash.jpg",
    alt: "Ilustração 3D de um cubo de vidro com uma rede de ligações lá dentro, pousado numa grelha de juntas vermelhas.",
  },
  {
    name: "Aikido para Pedidos de Última Hora",
    duration: "200 h",
    description:
      "Redirecionar a energia do pedido em vez de lhe resistir: dizer «sim, e…» a scope creep, prazos impossíveis e reuniões que podiam ser um email.",
    category: "Hubris Skills",
    image: "assets/growtika-8z9YLbQhxvE-unsplash.jpg",
    alt: "Ilustração 3D de cubos de vidro verdes a seguir um tubo escuro até uma roda de válvula dourada.",
  },
  {
    name: "Skills Transumanas: Versão 2.0 de Ti",
    duration: "280 h",
    description:
      "Aumentar capacidades humanas com IA sem perder a parte humana: o que delegar, o que afiar e o que nunca terceirizar.",
    category: "Hubris Skills",
    image: "assets/growtika-pOWw4jJxKO8-unsplash.jpg",
    alt: "Ilustração 3D de um cérebro sobre uma espiral de esferas prateadas, com fios de luz azul a cair dele.",
  },
  {
    name: "Observabilidade ou: Onde Está o Wally?",
    duration: "240 h",
    description:
      "Logs e métricas para encontrar o bug que só aparece à sexta às 17h59.",
    category: "Observabilidade",
    image: "assets/growtika-0_SXOMJnhqI-unsplash.jpg",
    alt: "Ilustração 3D de uma esfera de cristal sobre degraus em arco vermelhos e pretos, rodeada de anéis concêntricos como um sinal.",
  },
  {
    name: "Quem Testa os Testes?",
    duration: "360 h",
    description:
      "Avaliações para agentes de IA que decidem sozinhos, sen passar cartão.",
    category: "Engenharia",
    image: "assets/growtika-Mw3SqzUt_WM-unsplash.jpg",
    alt: "Ilustração 3D de um cubo de vidro com uma esfera, suspenso por cima de uma barra de onde pendem seis esferas azuis.",
  },
  {
    name: "Git Blame: Uma Série Forense",
    duration: "280 h",
    description:
      "Descobrir quem escreveu aquela linha às 3 da manhã, e descobrir que foste tu.",
    category: "Observabilidade",
    image: "assets/growtika-hFVYuJ-Eqjs-unsplash.jpg",
    alt: "Ilustração 3D de anéis de cubos azuis em arame, empilhados em camadas e ligados por tubos cor de cobre.",
  },
  {
    name: "Programar a Dois com um Fantasma",
    duration: "320 h",
    description:
      "Pair programming com um agente de IA: quem conduz, quem revê e como evitar que o fantasma assuste a base de código.",
    category: "Engenharia",
    image: "assets/growtika-sTbhw3_IUd4-unsplash.jpg",
    alt: "Ilustração 3D de uma sala de vidro com uma rede de cubos ligados por fios, atravessada por barras vermelhas e azuis.",
  },
  {
    name: "A Documentação que Ninguém Leu (Até Agora)",
    duration: "160 h",
    description:
      "READMEs, registos de decisões e diagramas que sobrevivem ao primeiro café e não mentem ao segundo.",
    category: "Documentação",
    image: "assets/growtika-ZfVyuV8l7WU-unsplash.jpg",
    alt: "Ilustração 3D de filas de cubos azuis iguais, cada um com um símbolo de leme branco.",
  },
];
//console.log(courses.length);
//console.log(courses[1].name);

window.courseCatalog = courses; // disponibilizar a lista de cursos para outros ficheiros JS

// CRIAR FUNCAO encontra o container ->para cada curso -> cria -> preenche ->

//esta variavel vai ser chamada pela func render cards
const catalogList = document.getElementById("catalogList");

//FILTROS MUTUOS
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");

//(o argumento courses, que passa a sujeito fo .forEach) indica o lenght da iteracao
//encontra o container *catalogList ->para cada curso -> cria -> preenche ->
function renderCard(courses) {
  if (!catalogList) return; //se nao existir catalogList, sai da funcao
  //contentor, limpar "os filhos" -- para os filtros -- tb limpa original HTML
  catalogList.replaceChildren();
  //para cada em courses, guarda nesta variavel interna e retorna o atributo da key name. so consola
  courses.forEach((oneCourse) => {
    // console.log(oneCourse.name);
    const cardColumn = document.createElement("article");
    //  adicionar as seguintes classes [espacos passam a virgulas]
    cardColumn.classList.add("col-12", "col-md-6", "col-lg-4");
    catalogList.append(cardColumn);
    // criar elemento X a partir do DOM, atribuir classes a x, e append ao elemento anterior
    const courseCard = document.createElement("div");
    courseCard.classList.add("card", "h-100", "course-card");
    cardColumn.append(courseCard);
    // criar elemento X a partir do DOM, atribuir classes a x, e append ao elemento anterior
    const cardImage = document.createElement("img");
    cardImage.classList.add("card-img-top");
    courseCard.append(cardImage);
    cardImage.src = basePath + oneCourse.image;
    cardImage.alt = oneCourse.alt;

    // criar elemento X a partir do DOM, atribuir classes a x, e append ao elemento anterior
    const cardBody = document.createElement("div");
    cardBody.classList.add("card-body");
    courseCard.append(cardBody);
    //FIM DAS CAIXAS
    const cardTitle = document.createElement("h3");
    cardTitle.classList.add("card-title", "h5");
    cardBody.append(cardTitle);
    cardTitle.textContent = oneCourse.name;
    //atencao i e elemento em linha e p ]e bloco
    //linha DENTRO DE BLOCO. contrario invalido
    const cardDuration = document.createElement("p");
    cardDuration.classList.add("card-text");
    cardBody.append(cardDuration);
    cardDuration.textContent = oneCourse.duration;
    const clockIcon = document.createElement("i");
    clockIcon.classList.add("bi", "bi-clock", "me-1");
    cardDuration.prepend(clockIcon);
    //
    const cardDescription = document.createElement("p");
    cardDescription.classList.add("card-text");
    cardBody.append(cardDescription);
    cardDescription.textContent = oneCourse.description;
    //
    const cardFooter = document.createElement("div");
    cardFooter.classList.add("card-footer", "d-flex", "justify-content-between", "align-items-center");
    courseCard.append(cardFooter);

    const cardCategory = document.createElement("span");
    cardCategory.classList.add("badge-soft");
    cardFooter.append(cardCategory);
    cardCategory.textContent = oneCourse.category;
  });
}


if (catalogList && searchInput && categoryFilter) {
  renderCard(courses);
 //  sujeito    verbo         evento   o que correr
searchInput.addEventListener("input", filterCourses);
categoryFilter.addEventListener("change", filterCourses);
}




function filterCourses() {
  if (!searchInput || !categoryFilter) return; //se nao existir searchInput ou categoryFilter, sai da funcao
  
  const userInput = searchInput.value.trim().toLowerCase();
  const userCategory = categoryFilter.value;
  console.log(userInput, userCategory);

  const searchResults = courses.filter(
    (oneCourse) =>
      (oneCourse.name.toLowerCase().includes(userInput) ||
        oneCourse.description.toLowerCase().includes(userInput) ||
         oneCourse.category.toLowerCase().includes(userInput)) &&
      (userCategory === "all" || oneCourse.category === userCategory)
  );
 

  //posicional
 renderCard(searchResults, courses);
}



//searchInput . value . trim() . toLowerCase()
//     │          │       │           │
//  o campo   "  Git "  "Git"       "git"
//do campo, tira o texto; ao texto, tira os espaços; ao que sobra, passa a minúsculas
//filter is a boolean forEach returns array of true
