window.addEventListener("load", () => {
    const name = document.querySelector(".hero-text h1 span");

    name.style.backgroundSize = "0% 100%";

    setTimeout(() => {
        name.classList.add("highlight");
    }, 600);
});


// ===== SCROLL REVEAL SECTIONS =====
const revealElements = document.querySelectorAll("section");

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;

    revealElements.forEach((el) => {
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 120) {
            el.classList.add("reveal");
        }
    });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
window.addEventListener("load", () => {
    const name = document.querySelector(".hero-text span");
    name.classList.add("highlight");
});

window.addEventListener("load", () => {
    const nameSpan = document.querySelector(".hero-text span");

    const letters = nameSpan.textContent.split("");

    nameSpan.innerHTML = letters
        .map((letter, index) => {
            if (letter === " ") {
                return `<span class="letter" style="--i:${index}">&nbsp;</span>`;
            }
            return `<span class="letter" style="--i:${index}">${letter}</span>`;
        })
        .join("");

    nameSpan.classList.add("highlight");
});
