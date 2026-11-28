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
    duration: 32,
    description:
      "Escavar código legado sem acordar a produção: datar commits, mapear dependências e decidir o que fazer com o comentário «não mexer».",
    category: "Documentação",
  },
  {
    name: "Aikido para Pedidos de Última Hora",
    duration: 20,
    description:
      "Redirecionar a energia do pedido em vez de lhe resistir: dizer «sim, e…» a scope creep, prazos impossíveis e reuniões que podiam ser um email.",
    category: "Hubriskill",
  },
  {
    name: "Skills Transumanas: Versão 2.0 de Ti",
    duration: 28,
    description:
      "Aumentar capacidades humanas com IA sem perder a parte humana: o que delegar, o que afiar e o que nunca terceirizar.",
    category: "Hubriskill",
  },
  {
    name: "Observabilidade ou: Onde Está o Wally?",
    duration: 24,
    description:
      "Logs e métricas para encontrar o bug que só aparece à sexta às 17h59.",
    category: "Observabilidade",
  },
  {
    name: "Quem Testa os Testes?",
    duration: 36,
    description:
      "Avaliações para agentes de IA que decidem sozinhos, sen passar cartão.",
    category: "Engenhairia",
  },
  {
    name: "Git Blame: Uma Série Forense",
    duration: 28,
    description:
      "Descobrir quem escreveu aquela linha às 3 da manhã, e descobrir que foste tu.",
    category: "Observabilidade",
  },
  {
    name: "Programar a Dois com um Fantasma",
    duration: 32,
    description:
      "Pair programming com um agente de IA: quem conduz, quem revê e como evitar que o fantasma assuste a base de código.",
    category: "Engenhairia",
  },
  {
    name: "A Documentação que Ninguém Leu (Até Agora)",
    duration: 16,
    description:
      "READMEs, registos de decisões e diagramas que sobrevivem ao primeiro café e não mentem ao segundo.",
    category: "Documentação",
  },
];
//console.log(courses.length);
//console.log(courses[1].name);

//FUNCAO encontra o container ->para cada curso -> cria -> preenche ->

const cardContainer = document.getElementById("catalogList");
//esta variavel vai ser chamada pela func render cards
//encontra o container ->para cada curso -> cria -> preenche ->

function renderCard(courses) {
    //contentor, limpar "os filhos" -- para os filtros -- tb limpa original HTML
    cardContainer.replaceChildren();
    //para cada em courses, guarda nesta variavel interna e retorna o atributo da key name. so consola
    courses.forEach(oneCourse => {console.log(oneCourse.name)




    });

}
renderCard(courses);