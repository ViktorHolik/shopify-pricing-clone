document.addEventListener("DOMContentLoaded", function () {
  // 🔹 Mobile nav toggle
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector("nav ul");

  hamburger.addEventListener("click", () => {
    navMenu.classList.toggle("active");
  });

  document.addEventListener("click", (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
      navMenu.classList.remove("active");
    }
  });

  // 🔹 Price billing buttons
  const buttons = document.querySelectorAll(".price-btn");
  buttons.forEach((btn) =>
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    })
  );

  // 🔹 Plan buttons (mobile)
  const planButtons = document.querySelectorAll(".plans-button");
  const mostPopular = document.getElementById("mostPopularBadge");
  const cards = document.querySelectorAll(".card");
  const label = document.getElementById("plansLabel");

  planButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      planButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      if (btn.id === "plus") {
        label.style.color = "white";
        label.style.backgroundColor = "#0070f3";
      } else {
        label.style.color = "#333";
        label.style.backgroundColor = "#00e58b";
      }

      mostPopular.style.display = btn.id === "basic" ? "block" : "none";

      cards.forEach((card) => {
        card.classList.remove("active");
        if (card.id === `${btn.id}Card`) {
          card.classList.add("active");
        }
      });
    });
  });

  // 🔹 Set default active on load
  const defaultButton = document.getElementById("basic");
  if (defaultButton) defaultButton.classList.add("active");
  if (mostPopular) mostPopular.style.display = "block";

  // 🔹 Carousel functionality (with accurate active dot handling)
  const carousel = document.getElementById("carousel");
  const dots = document.querySelectorAll("#carouselDots .dot");
  const cards2 = document.querySelectorAll("#carousel .card2");

  if (carousel && dots.length > 0 && cards2.length > 0) {
    const updateActiveDot = () => {
      const scrollLeft = carousel.scrollLeft;

      let closestIndex = 0;
      let closestDistance = Infinity;

      cards2.forEach((card, index) => {
        const cardLeft = card.offsetLeft;
        const distance = Math.abs(cardLeft - scrollLeft);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === closestIndex);
      });
    };

    carousel.addEventListener("scroll", () => {
      window.requestAnimationFrame(updateActiveDot);
    });

    dots.forEach((dot, index) => {
      dot.addEventListener("click", () => {
        const card = cards2[index];
        if (card) {
          carousel.scrollTo({
            left: card.offsetLeft,
            behavior: "smooth",
          });
        }
      });
    });

    // Initial sync
    updateActiveDot();
  }
});
