
// NAMA TAMU DARI LINK

const params = new URLSearchParams(window.location.search);
const guest = params.get("to");

const guestName = document.getElementById("guestName");

if (guest && guestName) {
    guestName.textContent = guest;
}


// COVER SLIDESHOW

const coverSlides = document.querySelectorAll(".cover-slide");

let currentCover = 0;

function startCoverSlideshow() {

    if (coverSlides.length <= 1) return;

    setInterval(() => {

        coverSlides[currentCover].classList.remove("active");

        currentCover = (currentCover + 1) % coverSlides.length;

        coverSlides[currentCover].classList.add("active");

    }, 4000);

}

startCoverSlideshow();


// BUKA UNDANGAN


function openInvitation() {

    const cover = document.getElementById("cover");
    const invitation = document.getElementById("invitation");

    // Cegah tombol diklik berulang
    if (cover.classList.contains("cover-exit")) return;

    // Animasi cover keluar
    cover.classList.add("cover-exit");

    // Tampilkan undangan setelah transisi
    setTimeout(() => {

        cover.style.display = "none";

        invitation.classList.remove("hidden");
        invitation.classList.add("show");

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

    }, 1200);

}


// SLIDESHOW COVER HALAMAN UTAMA

const heroSlides = document.querySelectorAll(".hero-slide");

let currentHero = 0;

if (heroSlides.length > 1) {
    setInterval(() => {
        heroSlides[currentHero].classList.remove("active");

        currentHero = (currentHero + 1) % heroSlides.length;

        heroSlides[currentHero].classList.add("active");
    }, 4000);
}

// ANIMASI SAAT SCROLL

const revealElements = document.querySelectorAll(
    ".opening, .person-card, .gallery-item, .event-card, .closing"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});
