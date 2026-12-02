document.addEventListener("DOMContentLoaded", () => {
  // Menu de navigation pour les écrans mobiles
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      navigation.classList.toggle("open", !isOpen);
      menuButton.setAttribute("aria-label", isOpen ? "Ouvrir le menu" : "Fermer le menu");
    });

    navigation.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Ouvrir le menu");
      });
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 680) {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Année automatique dans le pied de page
  document.querySelectorAll(".current-year").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  // Apparition progressive des éléments lors du défilement
  const revealElements = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealElements.forEach((element) => observer.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add("is-visible"));
  }

  // Si photo.jpg n'est pas encore ajoutée, afficher les initiales JT
  document.querySelectorAll(".profile-photo").forEach((photo) => {
    const fallback = photo.parentElement.querySelector(".portrait-fallback");
    const showFallback = () => {
      photo.style.display = "none";
      if (fallback) fallback.style.display = "grid";
    };
    const showPhoto = () => {
      photo.style.display = "block";
      if (fallback) fallback.style.display = "none";
    };

    photo.addEventListener("error", showFallback);
    photo.addEventListener("load", showPhoto);
    if (photo.complete) {
      if (photo.naturalWidth > 0) showPhoto();
      else showFallback();
    }
  });
});
