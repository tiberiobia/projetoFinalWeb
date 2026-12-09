const coursesCarousel = document.getElementById("coursesCarousel");

if (coursesCarousel) {
  // Verifica se a variável window.courseCatalog é um array antes de usá-la
  const courses = Array.isArray(window.courseCatalog) ? window.courseCatalog : [];
  // Limpa os indicadores e o conteúdo do carrossel antes de preenchê-los
  const indicators = coursesCarousel.querySelector(".carousel-indicators");// Faz referência aos indicadores do carrossel
  const carouselInner = coursesCarousel.querySelector(".carousel-inner");// Faz referência ao conteúdo do carrossel

  // Preenche os indicadores e o conteúdo do carrossel com os cursos
  if (indicators && carouselInner && courses.length > 0) {
    indicators.replaceChildren();
    carouselInner.replaceChildren();

  courses.slice(0, 3).forEach((course, index) => {
    // Cria o indicador do carrossel
    const indicator = document.createElement("button");
    indicator.type = "button";
    indicator.dataset.bsTarget = "#coursesCarousel";
    indicator.dataset.bsSlideTo = index;
    indicator.setAttribute("aria-label", `Curso ${index + 1}`);
    if (index === 0) {
      indicator.classList.add("active");
      indicator.setAttribute("aria-current", "true");
    }
    indicators.append(indicator);

    // Cria o item do carrossel
    const carouselItem = document.createElement("div");
    carouselItem.classList.add("carousel-item");
    if (index === 0) {
      carouselItem.classList.add("active");
    }

    // Cria a estrutura do card do curso dentro do item do carrossel
    const row = document.createElement("div");
    row.classList.add("row", "justify-content-center", "pb-5");
  
    // Cria a coluna do card
    const column = document.createElement("article");
    column.classList.add("col-12", "col-lg-8");
 
    // Cria o card do curso
    const card = document.createElement("div");
    card.classList.add("card", "h-100", "course-card");
   
    //  Cria a imagem do card
    const image = document.createElement("img");
    image.classList.add("card-img-top");
    image.src = course.image;
    image.alt = course.alt;
    
    //  Cria o corpo do card
    const cardBody = document.createElement("div");
    cardBody.classList.add("card-body");
   

    const title = document.createElement("h3");
    title.classList.add("card-title", "h5");
    title.textContent = course.name;
  
    //  Cria a duração do curso
    const duration = document.createElement("p");
    duration.classList.add("card-text");
    duration.textContent = course.duration;
   
    const description = document.createElement("p");
    description.classList.add("card-text");
    description.textContent = course.description;
    

    const category = document.createElement("span");
    category.classList.add("badge-soft");
    category.textContent = course.category;
   

    cardBody.append(title, duration, description, category);
    card.append(image, cardBody);
    column.append(card);
    row.append(column);
    carouselItem.append(row);
    carouselInner.append(carouselItem);
  });
  }
}

// Adiciona os números da escola e os cursos em destaque por meio de uma função de mapeamento e inserção de HTML
const stats = document.getElementById("stats");
if (stats) {
  // Define os dados dos números da escola
  const schoolStats = [
    ["2 500+", "Alunos formados"],
    ["8", "Cursos"],
    ["92%", "Empregabilidade"],
    ["4.9★", "Avaliação"],
  ];
  // Limpa o conteúdo existente antes de adicionar os novos elementos
  stats.replaceChildren();
// Itera sobre os dados e cria os elementos HTML correspondentes
  schoolStats.forEach(([numberText, labelText]) => {
    const col = document.createElement("div");
    col.classList.add("col-6", "col-md-3");

    const valueEl = document.createElement("p");
    valueEl.classList.add("display-6", "fw-bold", "text-brand", "mb-0");
    valueEl.textContent = numberText;

    const labelEl = document.createElement("p");
    labelEl.classList.add("text-body-secondary");
    labelEl.textContent = labelText;

    col.append(valueEl, labelEl);
    stats.append(col);
  });
  
}