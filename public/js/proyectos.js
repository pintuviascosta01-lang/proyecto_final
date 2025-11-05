// proyectos.js - mostrar todos los proyectos en proyectos.html
document.addEventListener("DOMContentLoaded", () => {
  const cont = document.getElementById("todosProyectos");
  if (!cont) return;

  fetch("/data")
    .then((r) => r.json())
    .then((data) => {
      console.log(data);
      cont.innerHTML = "";
      data.forEach((p) => {
        const card = document.createElement("div");
        card.className = "project-card";
        card.innerHTML = `
          <img src="${p.image_proyecto}" alt="${p.title_proyecto}">
          <div class="card-body">
            <h3>${p.title_proyecto}</h3>
            <p>${p.description_proyecto}</p>
          </div>
        `;
        cont.appendChild(card);
      });
    })
    .catch((e) => console.error(e));
});
