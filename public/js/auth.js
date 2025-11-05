document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const registerForm = document.getElementById("registerForm");

  function getNav() {
    return (
      document.getElementById("nav_items") ||
      document.querySelector(".header nav")
    );
  }

  function showMessage(msg, isError = false) {
    const div = document.createElement("div");
    div.textContent = msg;
    div.style.position = "fixed";
    div.style.top = "20px";
    div.style.right = "20px";
    div.style.padding = "10px 14px";
    div.style.background = isError ? "#e74c3c" : "#27ae60";
    div.style.color = "white";
    div.style.borderRadius = "4px";
    div.style.zIndex = 9999;
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 2500);
  }

  function updateNavigation(user) {
    const nav = getNav();
    if (!nav) return;

    const existing = nav.querySelector(".user-info");
    if (existing) existing.remove();
    const existingLogout = nav.querySelector(".logout-btn");
    if (existingLogout) existingLogout.remove();

    const loginLink = Array.from(nav.querySelectorAll("a")).find(
      (a) => a.getAttribute("href") && a.getAttribute("href").includes("/login")
    );
    if (loginLink) loginLink.remove();

    const profileLink = document.createElement("a");
    profileLink.href = "/profile";
    profileLink.textContent = "Perfil";
    profileLink.style.margin = "0 8px";
    profileLink.className = "profile-link";

    const span = document.createElement("span");
    span.className = "user-info";
    span.textContent = `¡${user.name_user}!`;
    span.style.margin = "0 10px";
    span.style.color = "#fff";

    const btn = document.createElement("button");
    btn.className = "logout-btn";
    btn.textContent = "Cerrar sesión";
    btn.style.marginLeft = "8px";
    btn.style.padding = "6px 10px";
    btn.style.borderRadius = "4px";
    btn.style.border = "none";
    btn.style.cursor = "pointer";
    btn.addEventListener("click", async () => {
      localStorage.removeItem("currentUser");
      try {
        const res = await fetch("/users/logout", { method: "POST" });
        if (res.ok) {
          window.location.href = "/login";
        } else {
          showMessage("Error cerrando sesión", true);
        }
      } catch (err) {
        console.error(err);
        showMessage("Error cerrando sesión", true);
      }
    });

    nav.appendChild(profileLink);
    nav.appendChild(span);
    nav.appendChild(btn);
  }

  function ensureLoginLink() {
    const nav = getNav();
    if (!nav) return;
    const hasLogin = Array.from(nav.querySelectorAll("a")).some(
      (a) => a.getAttribute("href") && a.getAttribute("href").includes("/login")
    );
    if (!hasLogin) {
      const a = document.createElement("a");
      a.href = "/login";
      a.textContent = "Login";
      nav.appendChild(a);
    }
  }

  async function checkSession() {
    const local = localStorage.getItem("currentUser");
    if (local) {
      try {
        const u = JSON.parse(local);
        updateNavigation(u);
      } catch (e) {
        localStorage.removeItem("currentUser");
      }
    }
    try {
      const res = await fetch("/users/check-session");
      if (!res.ok) return;
      const data = await res.json();
      if (data.isAuthenticated && data.user) {
        localStorage.setItem("currentUser", JSON.stringify(data.user));
        updateNavigation(data.user);
      } else {
        if (!local) ensureLoginLink();
      }
    } catch (err) {
      console.error("checkSession error", err);
    }
  }

  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const loginUser =
        (document.getElementById("loginUser") || {}).value || "";
      const loginPass =
        (document.getElementById("loginPass") || {}).value || "";
      if (!loginUser || !loginPass) {
        showMessage("Completa todos los campos", true);
        return;
      }
      try {
        const res = await fetch("/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ loginUser, loginPass }),
        });
        const data = await res.json();
        if (!res.ok) {
          showMessage(data.message || "Error inicio de sesión", true);
          return;
        }
        showMessage("Bienvenido " + data.user.name_user);
        try {
          localStorage.setItem("currentUser", JSON.stringify(data.user));
        } catch (e) {
        }
        updateNavigation(data.user);
        setTimeout(() => {
          window.location.href = "/";
        }, 800);
      } catch (err) {
        console.error(err);
        showMessage("Error en el servidor", true);
      }
    });
  }

  if (registerForm) {
    registerForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const regUser = (document.getElementById("regUser") || {}).value || "";
      const regPass = (document.getElementById("regPass") || {}).value || "";
      if (!regUser || !regPass) {
        showMessage("Completa todos los campos", true);
        return;
      }
      try {
        const res = await fetch("/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ regUser, regPass }),
        });
        const data = await res.json();
        if (!res.ok) {
          showMessage(data.message || "Error en registro", true);
          return;
        }
        showMessage("Registro exitoso");
        setTimeout(() => {
          window.location.href = "/login";
        }, 800);
      } catch (err) {
        console.error(err);
        showMessage("Error en el servidor", true);
      }
    });
  }

  checkSession();
});
