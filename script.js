/* Scroll Reveal */
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
  reveals.forEach((el) => {
    if (el.getBoundingClientRect().top < window.innerHeight - 100) {
      el.classList.add("active");
    }
  });
});

/* Scroll Progress */
const progressBar = document.getElementById("progress-bar");
window.addEventListener("scroll", () => {
  const scrolled =
    (document.documentElement.scrollTop /
      (document.documentElement.scrollHeight -
        document.documentElement.clientHeight)) *
    100;
  progressBar.style.width = scrolled + "%";
});

/* Typing Animation */
const text = "Data Scientist | Research Scholar";
const typing = document.querySelector(".typing");
let i = 0;

function type() {
  if (i < text.length) {
    typing.innerHTML += text.charAt(i);
    i++;
    setTimeout(type, 80);
  }
}
type();
