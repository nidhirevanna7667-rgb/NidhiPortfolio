const video = document.getElementById("introVideo");
const intro = document.getElementById("intro");
const portfolio = document.getElementById("portfolio");
const soundBtn = document.getElementById("soundBtn");
const skipBtn = document.getElementById("skipBtn");


// =========================================
// ENABLE VOICE
// =========================================

soundBtn.addEventListener("click", function () {

    video.muted = false;
    video.volume = 1;

    video.play();

    soundBtn.textContent = "🔊 Voice On";

});


// =========================================
// SHOW PORTFOLIO
// =========================================

function showPortfolio() {

    intro.classList.add("hide");

    portfolio.classList.add("show");

    document.body.style.overflow = "auto";

    setTimeout(function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }, 500);

}


// =========================================
// VIDEO FINISHED
// =========================================

video.addEventListener("ended", function () {

    showPortfolio();

});


// =========================================
// SKIP INTRO
// =========================================

skipBtn.addEventListener("click", function () {

    video.pause();

    showPortfolio();

});


// =========================================
// SCROLL REVEAL
// =========================================

function revealOnScroll() {

    const elements =
        document.querySelectorAll(".section-container");

    elements.forEach(function(element) {

        const position =
            element.getBoundingClientRect().top;

        const screenPosition =
            window.innerHeight * 0.85;

        if (position < screenPosition) {

            element.classList.add("reveal", "active");

        }

    });

}


// =========================================
// SCROLL EVENT
// =========================================

window.addEventListener("scroll", revealOnScroll);


// =========================================
// INITIAL CHECK
// =========================================

revealOnScroll();


// =========================================
// VIDEO ERROR
// =========================================

video.addEventListener("error", function () {

    console.log("Video could not be loaded.");

    showPortfolio();

});


// =========================================
// PREVENT SCROLL DURING INTRO
// =========================================

document.body.style.overflow = "hidden";


console.log("Nidhi Portfolio Loaded");