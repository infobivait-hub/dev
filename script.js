const revealElements = document.querySelectorAll(".chapter-card, .product-card, .trust-card");

const onScrollReveal = () => {
  const trigger = window.innerHeight * 0.85;
  revealElements.forEach((element) => {
    const top = element.getBoundingClientRect().top;
    if (top < trigger) {
      element.classList.add("visible");
    }
  });
};

window.addEventListener("scroll", onScrollReveal);
window.addEventListener("load", onScrollReveal);
