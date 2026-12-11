
// =============================
// MUSIK
// =============================

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");

function toggleMusic() {
    if (music.paused) {
        music.play().then(() => {
            musicBtn.innerHTML = "⏸ Pause Music";
        }).catch(() => {
            alert("Pastikan file lagu.mp3 sudah tersedia!");
        });
    } else {
        music.pause();
        musicBtn.innerHTML = "🎵 Play Music";
    }
}

// =============================
// BINTANG BERKEDIP
// =============================

const sky = document.getElementById("sky");

for (let i = 0; i < 45; i++) {
    const star = document.createElement("span");

    star.className = "star";
    star.innerHTML = "✦";

    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.fontSize = (8 + Math.random() * 12) + "px";
    star.style.animationDelay = Math.random() * 3 + "s";

    sky.appendChild(star);
}

// =============================
// POPUP HADIAH
// =============================

function openSurprise() {
    document.getElementById("giftPopup").style.display = "flex";

    if (music.paused) {
        toggleMusic();
    }

    createHearts(35);
}

function closeGift() {
    document.getElementById("giftPopup").style.display = "none";
}

// =============================
// TIUP LILIN
// =============================

let candleBlown = false;

function blowCandle() {
    if (candleBlown) return;

    candleBlown = true;

    document.getElementById("flame").style.display = "none";

    document.getElementById("wishText").innerHTML =
        "YAAAY! Semoga semua impian Sayang terkabul! 🥹🩵";

    createHearts(50);
}

// =============================
// KEJUTAN TERAKHIR
// =============================

function finalSurprise() {
    document.getElementById("finalPopup").style.display = "flex";

    createHearts(70);
}

function closeFinal() {
    document.getElementById("finalPopup").style.display = "none";
}

// =============================
// ANIMASI HATI
// =============================

function createHearts(total) {
    const emojis = ["🩵", "💙", "🤍", "✨", "🌸", "💕"];

    for (let i = 0; i < total; i++) {
        const heart = document.createElement("div");

        heart.className = "floating-heart";

        heart.innerHTML =
            emojis[Math.floor(Math.random() * emojis.length)];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.fontSize = (15 + Math.random() * 25) + "px";
        heart.style.animationDuration =
            (3 + Math.random() * 3) + "s";

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6500);
    }
}

// =============================
// HATI OTOMATIS
// =============================

setInterval(() => {
    const heart = document.createElement("div");

    heart.className = "floating-heart";
    heart.innerHTML = "🩵";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = "18px";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 5000);

}, 1800);

// =============================
// TUTUP POPUP KETIKA KLIK LUAR
// =============================

document.querySelectorAll(".overlay").forEach(popup => {
    popup.addEventListener("click", function(event) {
        if (event.target === popup) {
            popup.style.display = "none";
        }
    });
});
