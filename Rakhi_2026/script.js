const openingScreen = document.getElementById("opening-screen");
const introScreen = document.getElementById("intro-screen");
const personalScreen = document.getElementById("personal-screen");
const rakhiScreen = document.getElementById("rakhi-screen");

const continueButton = document.getElementById("continue-btn");
const rakhiButton = document.getElementById("rakhi-btn");
const rakhiWrapper = document.getElementById("rakhi-wrapper");

const tapRakhiText = document.getElementById("tap-rakhi-text");
const revealHint = document.querySelector(".reveal-hint");
const celebration = document.getElementById("celebration");
const sisterScreen = document.getElementById("sister-screen");
const sisterButtons = document.querySelectorAll(".sister-btn");
const messageScreen = document.getElementById("message-screen");
const sisterName = document.getElementById("sister-name");
const sisterMessage = document.getElementById("sister-message");
const finalButton = document.getElementById("final-btn");
const finalScreen = document.getElementById("final-screen");
const particlesContainer = document.getElementById("particles");

// =========================================
// SCREEN 1 → SCREEN 2
// =========================================

openingScreen.addEventListener("click", function () {

    openingScreen.style.display = "none";
    introScreen.style.display = "flex";

});


// =========================================
// SCREEN 2 → SCREEN 3
// =========================================

continueButton.addEventListener("click", function () {

    introScreen.style.display = "none";
    personalScreen.style.display = "flex";

});


// =========================================
// SCREEN 3 → SCREEN 4
// =========================================

rakhiButton.addEventListener("click", function () {

    personalScreen.style.display = "none";
    rakhiScreen.style.display = "flex";

});


// =========================================
// RAKHI REVEAL
// =========================================

rakhiWrapper.addEventListener("click", function () {

    // Prevent clicking again
    rakhiWrapper.style.pointerEvents = "none";

    // Hide instructions
    tapRakhiText.style.display = "none";
    revealHint.style.display = "none";

    // Rakhi animation
   rakhiWrapper.classList.add("rakhi-reveal");

    setTimeout(function () {

        createFlowers();
        createSparkles();

        setTimeout(function () {

    celebration.style.display = "flex";

    setTimeout(function () {

        rakhiScreen.style.display = "none";
        sisterScreen.style.display = "flex";

    }, 3500);

}, 700);

    }, 400);

});


// =========================================
// CREATE FALLING FLOWERS
// =========================================

function createFlowers() {

    const flowers = ["🌸", "🌺", "🌼", "🌷"];

    for (let i = 0; i < 25; i++) {

        const flower = document.createElement("div");

        flower.classList.add("flower");

        flower.innerText =
            flowers[Math.floor(Math.random() * flowers.length)];

        flower.style.left =
            Math.random() * 100 + "vw";

        flower.style.animationDuration =
            (3 + Math.random() * 4) + "s";

        flower.style.fontSize =
            (18 + Math.random() * 15) + "px";

        document.body.appendChild(flower);

        setTimeout(function () {

            flower.remove();

        }, 8000);

    }

}


// =========================================
// CREATE SPARKLES
// =========================================

function createSparkles() {

    const sparkles = ["✨", "✦", "⭐"];

    for (let i = 0; i < 20; i++) {

        const sparkle = document.createElement("div");

        sparkle.classList.add("sparkle-particle");

        sparkle.innerText =
            sparkles[Math.floor(Math.random() * sparkles.length)];

        sparkle.style.left =
            (40 + Math.random() * 20) + "vw";

        sparkle.style.top =
            (40 + Math.random() * 20) + "vh";

        document.body.appendChild(sparkle);

        setTimeout(function () {

            sparkle.remove();

        }, 1500);

    }

}
// =========================================
// SISTER SELECTION
// =========================================

// =========================================
// SISTER SELECTION
// =========================================

sisterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const selectedSister = button.dataset.sister;

        let name = "";
        let message = "";

        if (selectedSister === "chaitra") {

            name = "Dear Chaitra AKKA ❤️";

            message =
                "Some bonds are just a little more special. " +
                "No matter where we are, you will always have " +
                "a special place in my heart. Happy Raksha Bandhan!";

        }

        else if (selectedSister === "shreya") {

            name = "Dear Shreya 🌸";

            message =
                "Wishing you lots of happiness, laughter and good moments. " +
                "This little Rakhi is just a reminder that our bond will " +
                "always mean something special to me.";

        }

        else if (selectedSister === "akanksha") {

            name = "Dear Akanksha ✨";

            message =
                "Distance may change where we are, but it can never change " +
                "the bond we share. Wishing you a beautiful and happy " +
                "Raksha Bandhan!";

        }

        else if (selectedSister === "aishwarya") {

            name = "Dear Aishwarya 🪷";

            message =
                "May your life always be filled with happiness, success " +
                "and beautiful memories. Sending you this little Rakhi " +
                "with lots of love. Happy Raksha Bandhan!";

        }

        sisterName.innerText = name;
        sisterMessage.innerText = message;

        sisterScreen.style.display = "none";
        messageScreen.style.display = "flex";

    });

});
// =========================================
// FINAL SURPRISE
// =========================================

finalButton.addEventListener("click", function () {

    messageScreen.style.display = "none";
    finalScreen.style.display = "flex";

    createFlowers();
    createSparkles();

});
// =========================================
// BACKGROUND PARTICLES
// =========================================

function createBackgroundParticles() {

    for (let i = 0; i < 30; i++) {

        const particle = document.createElement("div");

        particle.classList.add("particle");

        particle.style.left =
            Math.random() * 100 + "vw";

        particle.style.animationDuration =
            (6 + Math.random() * 8) + "s";

        particle.style.animationDelay =
            Math.random() * 8 + "s";

        particle.style.width =
            (2 + Math.random() * 4) + "px";

        particle.style.height =
            particle.style.width;

        particlesContainer.appendChild(particle);

    }

}

createBackgroundParticles();