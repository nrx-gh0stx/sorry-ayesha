/* =====================================================
   SORRY — AYESHA
   7 SCENE CINEMATIC LETTER
===================================================== */


/* =====================================================
   SETTINGS
===================================================== */

const totalScenes = 7;

let currentScene = 1;

let automaticMode = true;

let timer = null;


/*
    Approximate automatic timings.

    Total:
    15 + 14 + 20 + 18 + 18 + 25
    = around 110 seconds
*/

const sceneDurations = {

    1: 15000,

    2: 14000,

    3: 20000,

    4: 18000,

    5: 18000,

    6: 25000

};


/* =====================================================
   ELEMENTS
===================================================== */

const scenes =
    document.querySelectorAll(".scene");

const progressBar =
    document.getElementById("progressBar");

const sceneNumber =
    document.getElementById("sceneNumber");

const nextButton =
    document.getElementById("nextBtn");

const backButton =
    document.getElementById("backBtn");

const typingText =
    document.getElementById("typingText");


/* =====================================================
   SHOW SCENE
===================================================== */

function showScene(number) {

    if (number < 1) {
        number = 1;
    }

    if (number > totalScenes) {
        number = totalScenes;
    }

    currentScene = number;


    /* Remove active class */

    scenes.forEach(scene => {

        scene.classList.remove("active");

    });


    /* Activate selected scene */

    const selectedScene =
        document.querySelector(
            `.scene-${currentScene}`
        );

    if (selectedScene) {

        selectedScene.classList.add("active");

    }


    /* Update counter */

    sceneNumber.textContent =
        String(currentScene).padStart(2, "0");


    /* Update progress */

    const progress =
        (currentScene / totalScenes) * 100;

    progressBar.style.width =
        progress + "%";


    /* Update buttons */

    if (currentScene === 1) {

        backButton.style.opacity = ".3";

    } else {

        backButton.style.opacity = "1";

    }


    if (currentScene === totalScenes) {

        nextButton.textContent = "Replay ↻";

    } else {

        nextButton.textContent = "Next →";

    }


    /* Special scene effects */

    if (currentScene === 3) {

        startTypewriter();

    }


    if (currentScene === 5) {

        resetCards();

    }


    /* Automatic timing */

    startAutomaticTimer();

}


/* =====================================================
   NEXT
===================================================== */

function nextScene() {

    if (currentScene === totalScenes) {

        showScene(1);

        return;

    }

    showScene(currentScene + 1);

}


/* =====================================================
   PREVIOUS
===================================================== */

function previousScene() {

    if (currentScene > 1) {

        showScene(currentScene - 1);

    }

}


/* =====================================================
   AUTOMATIC TIMER
===================================================== */

function startAutomaticTimer() {

    clearTimeout(timer);

    if (!automaticMode) {
        return;
    }


    /* Last scene stays */

    if (currentScene === totalScenes) {
        return;
    }


    const duration =
        sceneDurations[currentScene];


    timer = setTimeout(() => {

        nextScene();

    }, duration);

}


/* =====================================================
   ENVELOPE
===================================================== */

let envelopeOpened = false;

function openEnvelope() {

    const envelope =
        document.getElementById("envelope");


    if (envelopeOpened) {
        return;
    }


    envelopeOpened = true;

    envelope.classList.add("open");


    /*
       Wait for the envelope animation,
       then move to scene 3.
    */

    setTimeout(() => {

        showScene(3);

    }, 1800);

}


/* =====================================================
   TYPEWRITER
===================================================== */

let typingStarted = false;


const messages = [

    "Ayesha...",

    "I know I made a mistake.",

    "And I know that simply saying sorry cannot erase what happened.",

    "But I still wanted to say it properly.",

    "I'm genuinely sorry."
];


async function startTypewriter() {

    if (typingStarted) {
        return;
    }


    typingStarted = true;


    typingText.textContent = "";


    for (let message of messages) {

        await typeMessage(
            message
        );


        await wait(900);

    }

}


/* =====================================================
   TYPE ONE MESSAGE
===================================================== */

function typeMessage(message) {

    return new Promise(resolve => {

        let index = 0;


        typingText.textContent = "";


        const interval =
            setInterval(() => {

                typingText.textContent +=
                    message[index];


                index++;


                if (index >= message.length) {

                    clearInterval(interval);

                    resolve();

                }

            }, 45);

    });

}


/* =====================================================
   WAIT
===================================================== */

function wait(milliseconds) {

    return new Promise(resolve => {

        setTimeout(
            resolve,
            milliseconds
        );

    });

}


/* =====================================================
   RESET TYPEWRITER
===================================================== */

function resetTypewriter() {

    typingStarted = false;

    typingText.textContent = "";

}


/* =====================================================
   MEMORY CARDS
===================================================== */

function resetCards() {

    const cards =
        document.querySelectorAll(
            ".memory-card"
        );


    cards.forEach(card => {

        card.style.animation = "none";

        card.offsetHeight;

        card.style.animation = "";

    });

}


/* =====================================================
   KEYBOARD CONTROLS
===================================================== */

document.addEventListener(
    "keydown",
    event => {

        if (event.key === "ArrowRight") {

            nextScene();

        }


        if (event.key === "ArrowLeft") {

            previousScene();

        }

    }
);


/* =====================================================
   INITIALIZE
===================================================== */

document.addEventListener(
    "DOMContentLoaded",
    () => {

        showScene(1);

    }
);