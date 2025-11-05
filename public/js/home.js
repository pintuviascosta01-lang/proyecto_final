// home.js - carga 3 proyectos destacados y controla carrusel
document.addEventListener("DOMContentLoaded", () => {
  // Load projects
  fetch("/data")
    .then((r) => r.json())
    .then((data) => {
      const container = document.getElementById("proyectosDestacados");
      if (!container) return;
      container.innerHTML = "";
      data.slice(0, 3).forEach((p) => {
        const card = document.createElement("div");
        card.className = "project-card";
        card.innerHTML = `
          <img src="${p.image_proyecto}" alt="${p.title_proyecto}">
          <div class="card-body">
            <h3>${p.title_proyecto}</h3>
            <p>${p.description_proyecto}</p>
          </div>
        `;
        container.appendChild(card);
      });
    })
    .catch((e) => console.error(e));

  // Carousel
  const carouselInner = document.querySelector(".carousel-inner");
  const images = document.querySelectorAll(".carousel-inner img");
  const nextBtn = document.getElementById("next");
  const prevBtn = document.getElementById("prev");
  let index = 0;

  function updateCarousel() {
    carouselInner.style.transform = `translateX(-${index * 100}%)`;
  }

  nextBtn.addEventListener("click", () => {
    index = (index + 1) % images.length;
    updateCarousel();
  });

  prevBtn.addEventListener("click", () => {
    index = (index - 1 + images.length) % images.length;
    updateCarousel();
  });

  setInterval(() => {
    index = (index + 1) % images.length;
    updateCarousel();
  }, 4000);
});

// --- Menú hamburguesa responsivo ---
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }
});
