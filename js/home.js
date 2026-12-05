const coursesCarousel = document.getElementById("coursesCarousel");

if (coursesCarousel) {
  const courses = window.courseCatalog;//assume que o catálogo de cursos está disponível globalmente como window.courseCatalog
  if (!Array.isArray(courses)) {
    throw new Error("Os cursos do catálogo não foram carregados.");
  }

  const indicators = coursesCarousel.querySelector(".carousel-indicators");// elemento de indicadores do carrossel
  const carouselInner = coursesCarousel.querySelector(".carousel-inner");// elemento interno do carrossel

  courses.slice(0, 3).forEach((course, index) => {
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

    const carouselItem = document.createElement("div");
    carouselItem.classList.add("carousel-item");
    if (index === 0) {
      carouselItem.classList.add("active");
    }

    const row = document.createElement("div");
    row.classList.add("row", "justify-content-center", "pb-5");
    carouselItem.append(row);

    const column = document.createElement("article");
    column.classList.add("col-12", "col-lg-8");
    row.append(column);

    const card = document.createElement("div");
    card.classList.add("card", "h-100", "course-card");
    column.append(card);

    const image = document.createElement("img");
    image.classList.add("card-img-top");
    image.src = course.image;
    image.alt = course.alt;
    card.append(image);

    const cardBody = document.createElement("div");
    cardBody.classList.add("card-body");
    card.append(cardBody);

    const title = document.createElement("h3");
    title.classList.add("card-title", "h5");
    title.textContent = course.name;
    cardBody.append(title);

    const duration = document.createElement("p");
    duration.classList.add("card-text");
    duration.textContent = course.duration;
    cardBody.append(duration);

    const description = document.createElement("p");
    description.classList.add("card-text");
    description.textContent = course.description;
    cardBody.append(description);

    const category = document.createElement("span");
    category.classList.add("badge-soft");
    category.textContent = course.category;
    cardBody.append(category);

    carouselInner.append(carouselItem);
  });
}
