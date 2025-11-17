
const characters = [
    {
        img: "remy.jpg",
        name: "Remy",
        text: "A tehetséges kis séfegér, aki nagy séf szeretne lenni."
    },
    {
        img: "linguini.jpg",
        name: "Linguini",
        text: "A bizonytalan, de jószívű konyhai kisegítő."
    },
    {
        img: "colette.jpg",
        name: "Colette",
        text: "A határozott és tehetséges szakácsnő."
    },
    {
        img: "gusteau.jpg",
        name: "Auguste Gusteau",
        text: "A híres séf, akinek a szelleme Remy-t inspirálja."
    },
    {
        img: "skinner.jpg",
        name: "Skinner",
        text: "A restaurac tulajdonosa, aki megpróbálja megállítani Remy-t."
    }
];

let currentIndex = 0;

const currentCard = document.getElementById("currentCharacter");
const nextBtn = document.getElementById("nextCharacterBtn");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const contactForm = document.getElementById("contactForm");


function updateCharacter() {
    const c = characters[currentIndex];
    currentCard.innerHTML = `
        <img src="${c.img}" alt="${c.name}">
        <h3>${c.name}</h3>
        <p>${c.text}</p>
    `;
}


nextBtn.addEventListener("click", () => {
    currentIndex++;
    if (currentIndex >= characters.length) currentIndex = 0;
    updateCharacter();
});


menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
    

    alert(`Köszönjük, ${name}! Üzenetét megkaptuk és hamarosan válaszolunk.`);

    contactForm.reset();
});


document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', (event) => {
        event.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 70,
                behavior: 'smooth'
            });
            

            if (window.innerWidth <= 768) {
                navLinks.classList.remove("active");
            }
        }
    });
});


updateCharacter();