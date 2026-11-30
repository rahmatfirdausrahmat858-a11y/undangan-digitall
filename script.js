
// ======================================
// NAMA TAMU DARI LINK
// ======================================

const params = new URLSearchParams(window.location.search);
const guest = params.get("to");
const guestName = document.getElementById("guestName");

if (guest && guestName) {
    guestName.textContent = guest;
}


// ======================================
// COVER SLIDESHOW
// ======================================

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


// ======================================
// BUKA UNDANGAN
// ======================================

function openInvitation() {
    const cover = document.getElementById("cover");
    const invitation = document.getElementById("invitation");

    if (!cover || !invitation) return;
    if (cover.classList.contains("cover-exit")) return;

    cover.classList.add("cover-exit");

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


// ======================================
// SLIDESHOW HALAMAN UTAMA
// ======================================

const heroSlides = document.querySelectorAll(".hero-slide");
let currentHero = 0;

if (heroSlides.length > 1) {
    setInterval(() => {
        heroSlides[currentHero].classList.remove("active");
        currentHero = (currentHero + 1) % heroSlides.length;
        heroSlides[currentHero].classList.add("active");
    }, 4000);
}


// ======================================
// ANIMASI SAAT SCROLL
// ======================================

const revealElements = document.querySelectorAll(
    ".opening, .person-card, .gallery-item, .event-card, .closing, .wishes-section"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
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
} else {
    revealElements.forEach(element => {
        element.classList.add("visible");
    });
}


// ======================================
// UCAPAN DAN DOA RESTU
// ======================================

const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbyvjCGgzzyHFHeWi827sjG6oQ66vyE-j8R_Dctefc45ul0o5NZ4aUAIbnTWiLYDRnbRKg/exec";

const wishForm = document.getElementById("wishForm");
const wishName = document.getElementById("wishName");
const wishMessage = document.getElementById("wishMessage");
const wishContainer = document.getElementById("wishContainer");
const wishStatus = document.getElementById("wishStatus");
const wishButton = document.getElementById("wishButton");


// Ambil daftar ucapan
function loadWishes() {

    if (!wishContainer) return;

    window.handleWishes = function(data) {

        wishContainer.replaceChildren();

        if (!data || data.length === 0) {
            const empty = document.createElement("p");
            empty.className = "empty-wishes";
            empty.textContent =
                "Belum ada ucapan. Jadilah yang pertama!";
            wishContainer.appendChild(empty);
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



// KIRIM UCAPAN
if (wishForm && wishName && wishMessage && wishButton) {

    wishForm.addEventListener("submit", function(e) {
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

        // Buat iframe tersembunyi
        let iframe = document.getElementById("wishFrame");

        if (!iframe) {
            iframe = document.createElement("iframe");
            iframe.name = "wishFrame";
            iframe.id = "wishFrame";
            iframe.style.display = "none";
            document.body.appendChild(iframe);
        }

        // Buat form pengiriman
        const sendForm = document.createElement("form");
        sendForm.method = "POST";
        sendForm.action = GOOGLE_SCRIPT_URL;
        sendForm.target = "wishFrame";

        const nameInput = document.createElement("input");
        nameInput.name = "name";
        nameInput.value = name;

        const messageInput = document.createElement("input");
        messageInput.name = "message";
        messageInput.value = message;

        sendForm.append(nameInput, messageInput);
        document.body.appendChild(sendForm);

        sendForm.submit();
        sendForm.remove();

        wishForm.reset();

        setTimeout(() => {
            loadWishes();
            wishButton.disabled = false;
            wishStatus.textContent =
                "Terima kasih! Periksa daftar ucapan di bawah.";
        }, 3000);
    });
}

loadWishes();
