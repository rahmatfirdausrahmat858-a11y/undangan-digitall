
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

/* UCAPAN DAN DOA RESTU */

const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwve02mnyB9S7zGaT48gvAOiDc0D6XcWY_GAlb5EYXKXuPNNgag1UjH0u6fsymo5MabTQ/exec";

const wishForm = document.getElementById("wishForm");
const wishName = document.getElementById("wishName");
const wishMessage = document.getElementById("wishMessage");
const wishContainer = document.getElementById("wishContainer");
const wishStatus = document.getElementById("wishStatus");
const wishButton = document.getElementById("wishButton");

function loadWishes() {

    window.handleWishes = function(data) {

        wishContainer.replaceChildren();

        if (!data || data.length === 0) {
            wishContainer.innerHTML =
                '<p class="empty-wishes">Belum ada ucapan. Jadilah yang pertama!</p>';
            return;
        }

        data.forEach(wish => {

            const card = document.createElement("div");
            card.className = "wish-card";

            const name = document.createElement("h4");
            name.textContent = wish.name;

            const message = document.createElement("p");
            message.textContent = wish.message;

            const date = document.createElement("small");
            date.textContent = wish.date;

            card.append(name, message, date);
            wishContainer.appendChild(card);

        });

    };

    const oldScript = document.getElementById("wishLoader");
    if (oldScript) oldScript.remove();

    const script = document.createElement("script");
    script.id = "wishLoader";

    script.src =
        GOOGLE_SCRIPT_URL +
        "?callback=handleWishes&t=" + Date.now();

    script.onerror = function() {
        wishContainer.textContent =
            "Ucapan belum bisa dimuat. Silakan coba lagi.";
    };

    document.body.appendChild(script);
}


wishForm.addEventListener("submit", async function(e) {

    e.preventDefault();

    const name = wishName.value.trim();
    const message = wishMessage.value.trim();

    if (!name || !message) return;

    if (name.length > 60 || message.length > 500) {
        wishStatus.textContent = "Ucapan terlalu panjang.";
        return;
    }

    wishButton.disabled = true;
    wishStatus.textContent = "Mengirim ucapan...";

    try {

        const formData = new URLSearchParams();
        formData.append("name", name);
        formData.append("message", message);

        await fetch(GOOGLE_SCRIPT_URL, {
            method: "POST",
            mode: "no-cors",
            body: formData
        });

        wishStatus.textContent =
            "Ucapan sedang diproses. Terima kasih!";

        wishForm.reset();

        setTimeout(loadWishes, 2500);

    } catch (error) {

        wishStatus.textContent =
            "Gagal mengirim. Silakan coba lagi.";

    } finally {

        wishButton.disabled = false;

    }

});

loadWishes();
