function showInvitation() {
    forcePlayMusic();

    const details = document.getElementById("details");
    if (details) {
        details.style.display = "block";
        details.scrollIntoView({
            behavior: "smooth"
        });
    }
}

const weddingDate = new Date("2027-01-06T08:00:00+07:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    if (distance <= 0) {
        document.querySelector(".countdown").innerHTML =
            "The Engagement Day Has Arrived!";
        return;
    }

    document.getElementById("days").textContent =
        Math.floor(distance / (1000 * 60 * 60 * 24));

    document.getElementById("hours").textContent =
        Math.floor((distance / (1000 * 60 * 60)) % 24);

    document.getElementById("minutes").textContent =
        Math.floor((distance / (1000 * 60)) % 60);

    document.getElementById("seconds").textContent =
        Math.floor((distance / 1000) % 60);
}

updateCountdown();
setInterval(updateCountdown, 1000);

// ========================================================
// បច្ចេកទេសបើកចម្រៀងភ្លាមៗពេលបើក Website (Instant Autoplay + iOS Unlock)
// ========================================================
function getMusicElement() {
    return document.getElementById("bgMusic");
}

function unlockWebAudio() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) {
        const ctx = new AudioCtx();
        if (ctx.state === "suspended") {
            ctx.resume();
        }
    }
}

function forcePlayMusic() {
    const music = getMusicElement();
    if (!music) return;

    unlockWebAudio();
    music.muted = false;
    music.volume = 1.0;

    const promise = music.play();
    if (promise !== undefined) {
        promise.then(() => {
            clearInterval(autoPlayTimer);
            removeUnlockEvents();
        }).catch(() => {
            // សាកល្បងចាក់បែបស្ងាត់ជាមុនសិន ដើម្បីឱ្យ Browser ត្រៀមឯកសារចម្រៀងរួចជាស្រេច
            music.muted = true;
            music.play().then(() => {
                music.muted = false;
            }).catch(() => {});
        });
    }
}

function removeUnlockEvents() {
    ["touchstart", "touchend", "mousedown", "click", "scroll", "keydown", "pointerdown"].forEach(evt => {
        window.removeEventListener(evt, forcePlayMusic);
        document.removeEventListener(evt, forcePlayMusic);
    });
}

// ១. បញ្ជាឱ្យលេងភ្លាមៗពេលបើកទំព័រ
forcePlayMusic();
window.addEventListener("DOMContentLoaded", forcePlayMusic);
window.addEventListener("load", forcePlayMusic);

// ២. ព្យាយាមចាក់រៀងរាល់ 250ms ក្នុងរយៈពេល 3 វិនាទីដំបូង
let attempts = 0;
const autoPlayTimer = setInterval(() => {
    attempts++;
    const music = getMusicElement();
    forcePlayMusic();
    if (attempts >= 12 || (music && !music.paused && !music.muted)) {
        clearInterval(autoPlayTimer);
    }
}, 250);

// ៣. ដោះសោសំឡេងភ្លាមៗនៅពេលមានការប៉ះ ឬចលនាតិចបំផុតលើអេក្រង់
["touchstart", "touchend", "mousedown", "click", "scroll", "keydown", "pointerdown"].forEach(evt => {
    window.addEventListener(evt, forcePlayMusic, { passive: true });
    document.addEventListener(evt, forcePlayMusic, { passive: true });
});
