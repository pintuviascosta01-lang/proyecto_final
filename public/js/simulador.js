// simulador.js - pintar pared en canvas
document.addEventListener("DOMContentLoaded", () => {
  const upload = document.getElementById("wallImage");
  const picker = document.getElementById("colorPicker");
  const canvas = document.getElementById("paintCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let img = new Image();

  upload && upload.addEventListener("change", (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const reader = new FileReader();
    reader.onload = function(ev) {
      img.onload = () => {
        // Fit image into canvas while preserving aspect ratio
        const maxW = canvas.width;
        const maxH = canvas.height;
        let w = img.width, h = img.height;
        const ratio = Math.min(maxW / w, maxH / h);
        const nw = w * ratio, nh = h * ratio;
        ctx.clearRect(0,0,canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(f);
  });

  picker && picker.addEventListener("input", (e) => {
    if (!img.src) { alert("Sube primero una imagen de la pared"); return; }
    // Draw image then overlay color with alpha
    ctx.globalCompositeOperation = "source-over";
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    ctx.fillStyle = e.target.value + "88";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  });
});
