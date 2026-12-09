
/* =========================================
   1. GLOBAL VARIABLES
========================================= */

let tabs = [
    "profile",
    "skills",
    "projects",
    "achievements",
    "contact"
];

let currentTab = 0;
let currentSubsection = 0;
let currentImageIndex = 0;

let currentImages = [];


/* =========================================
   2. HTML ELEMENT REFERENCES
========================================= */

let mainButtons = document.querySelectorAll("#main-navigation button");
let subNavigation = document.getElementById("sub-navigation");

let displayPicture = document.querySelector(".display-picture");
let previousImage = document.getElementById("previous-image");
let nextImage = document.getElementById("next-image");

const pageTitle = document.getElementById("page-title");


/* =========================================
   3. PAGE TITLE DATA
========================================= */

const pageTitles = {
    profile: "Profile",
    skills: "Skills",
    projects: "Projects",
    achievements: "Achievements",
    contact: "Contact Information"
};


/* =========================================
   4. IMAGE COLLECTIONS
========================================= */

let imageFiles = {

    /* PROFILE */
    profile: {

        "Personal Introduction": [
            "profile_personal_introduction.png"
        ],

        "Personal Background": [
            "personal_background.png"
        ],

        "Education": [
            "profile_education_1_yam.png",
            "profile_education_2_pisq.png",
            "profile_education_3_cklc.png",
            "profile_education_4_pcnhs.png",
            "profile_education_5_pcshs.png",
            "profile_education_6_pupsp.png"
        ],

        "Interests & Hobbies": [
            "profile_interests_&_hobbies_1_drawing.png",
            "profile_interests_&_hobbies_2_basketball.png",
            "profile_interests_&_hobbies_3_organize.png",
            "profile_interests_&_hobbies_4_music.png",
            "profile_interests_&_hobbies_5_stand_up.png",
            "profile_interests_&_hobbies_6_superhero.png",
            "profile_interests_&_hobbies_7_gaming.png"
        ]
    },


    /* PROJECTS */
    projects: {

        "money lite": [
            "project_1_money_lite.png"
        ],

        "shopping list": [
            "project_2_shopping_list.png"
        ],

        "Ellie": [
            "project_3_ellie.png"
        ],

        "Overseer": [
            "project_4_overseer.jpg"
        ]
    },


    /* ACHIEVEMENTS */
    achievements: {

        "CODESPARK 2026": [
            "achievements_1_codespark.png"
        ],

        "GAME JAM+ MANILA": [
            "achievements_2_game_jam_manila.png"
        ],

        "GAME JAM 2026": [
            "achievements_3_game_jam.png"
        ],

        "PayPal AI Hackaton": [
            "achievements_4_paypal_ai_hackaton.png"
        ],

        "#HackLaguna": [
            "achievements_5_hack_laguna.png"
        ],

        "#BuildHybridAI 2026": [
            "achievements_6_firebase_ai_logic.png"
        ]
    }
};


/* =========================================
   5. MAIN TAB NAVIGATION
========================================= */

/* SHOW MAIN TAB */
function showTab(index) {

    if (index < 0 || index >= tabs.length) {
        return;
    }

    currentTab = index;
    currentSubsection = 0;
    currentImageIndex = 0;

    /* HIDE ALL SECTIONS */
    let sections = document.querySelectorAll(".portfolio-section");

    sections.forEach(function(section) {
        section.classList.add("hidden");
    });

    /* SHOW ACTIVE SECTION */
    let activeSection = document.getElementById(tabs[currentTab]);

    activeSection.classList.remove("hidden");

    /* UPDATE MAIN NAVIGATION */
    mainButtons.forEach(function(button, i) {
        button.classList.toggle("active", i === currentTab);
    });

    /* UPDATE PAGE TITLE */
    pageTitle.textContent = pageTitles[tabs[currentTab]];

    /* CHECK FOR SIMPLE LAYOUT */
    let simpleLayout =
        tabs[currentTab] === "skills" ||
        tabs[currentTab] === "contact";

    document.getElementById("portfolio-layout")
        .classList.toggle("no-gallery-layout", simpleLayout);

    if (simpleLayout) {

        /* CLEAR SECONDARY NAVIGATION */
        subNavigation.innerHTML = "";

        /* SHOW ALL SUBSECTIONS */
        let subsections = activeSection.querySelectorAll(".subsection");

        subsections.forEach(function(subsection) {
            subsection.classList.remove("hidden");
        });

        /* HIDE IMAGE GALLERY */
        currentImages = [];

        displayPicture.style.visibility = "hidden";
        previousImage.style.display = "none";
        nextImage.style.display = "none";

    } else {

        createSubNavigation();
        showSubsection(0);
    }
}


/* =========================================
   6. SECONDARY NAVIGATION
========================================= */

/* CREATE SUBSECTION NAVIGATION */
function createSubNavigation() {

    subNavigation.innerHTML = "";

    let activeSection = document.getElementById(tabs[currentTab]);
    let subsections = activeSection.querySelectorAll(".subsection");

    subsections.forEach(function(subsection, index) {

        let button = document.createElement("button");

        button.textContent = subsection.dataset.label;

        button.addEventListener("click", function() {
            showSubsection(index);
        });

        subNavigation.appendChild(button);
    });
}


/* SHOW SUBSECTION */
function showSubsection(index) {

    let activeSection = document.getElementById(tabs[currentTab]);
    let subsections = activeSection.querySelectorAll(".subsection");
    let buttons = subNavigation.querySelectorAll("button");

    if (index < 0 || index >= subsections.length) {
        return;
    }

    currentSubsection = index;
    currentImageIndex = 0;

    /* SHOW SELECTED SUBSECTION */
    subsections.forEach(function(subsection, i) {
        subsection.classList.toggle("hidden", i !== currentSubsection);
    });

    /* UPDATE SECONDARY NAVIGATION */
    buttons.forEach(function(button, i) {
        button.classList.toggle("active", i === currentSubsection);
    });

    updateImageGallery();
}


/* =========================================
   7. IMAGE GALLERY
========================================= */

function updateImageGallery() {

    let activeSection = document.getElementById(tabs[currentTab]);
    let subsections = activeSection.querySelectorAll(".subsection");

    let subsectionLabel = subsections[currentSubsection].dataset.label;

    currentImages = imageFiles[tabs[currentTab]]?.[subsectionLabel] || [];

    let isImageFreeAchievement =
        tabs[currentTab] === "achievements" &&
        currentSubsection >= 6;

    let noImageLayout =
        currentImages.length === 0 || isImageFreeAchievement;

    let portfolioLayout = document.getElementById("portfolio-layout");

    /* CONTROL COLUMN LAYOUT */
    portfolioLayout.classList.toggle("no-image-layout", noImageLayout);

    /* CONTROL IMAGE VISIBILITY */
    if (!noImageLayout && currentImages.length > 0) {

        displayPicture.src =
            "assets/content/" + currentImages[currentImageIndex];

        displayPicture.style.visibility = "visible";

    } else {

        displayPicture.style.visibility = "hidden";
    }

    /* CONTROL GALLERY ARROWS */
    let showArrows =
        !noImageLayout && currentImages.length > 1;

    previousImage.style.display = showArrows ? "block" : "none";
    nextImage.style.display = showArrows ? "block" : "none";
}


/* CHANGE DISPLAYED IMAGE */
function changeImage(direction) {

    if (currentImages.length <= 1) return;

    currentImageIndex =
        (currentImageIndex + direction + currentImages.length)
        % currentImages.length;

    updateImageGallery();

    /* ACTIVATE ARROW GLOW */
    const arrow = direction === -1
        ? previousImage
        : nextImage;

    arrow.classList.add("glow");

    setTimeout(() => {
        arrow.classList.remove("glow");
    }, 250);
}


/* =========================================
   8. MAIN NAVIGATION BUTTON EVENTS
========================================= */

mainButtons.forEach(function(button, index) {

    button.addEventListener("click", function() {
        showTab(index);
    });
});


/* =========================================
   9. IMAGE GALLERY BUTTON EVENTS
========================================= */

previousImage.addEventListener("click", function() {
    changeImage(-1);
});

nextImage.addEventListener("click", function() {
    changeImage(1);
});


/* =========================================
   10. KEYBOARD CONTROLS
========================================= */

document.addEventListener("keydown", function(event) {

    /* IGNORE KEYBOARD CONTROLS WHILE TYPING */
    if (
        event.target.tagName === "INPUT" ||
        event.target.tagName === "TEXTAREA"
    ) {
        return;
    }

    let key = event.key.toLowerCase();


    /* MAIN NAVIGATION: Q / E */

    if (key === "q" && currentTab > 0) {
        showTab(currentTab - 1);
    }

    if (key === "e" && currentTab < tabs.length - 1) {
        showTab(currentTab + 1);
    }


    /* SUBSECTION NAVIGATION: W / S */

    if (key === "w") {
        showSubsection(currentSubsection - 1);
    }

    if (key === "s") {
        showSubsection(currentSubsection + 1);
    }


    /* IMAGE GALLERY: A / D */

    if (key === "a") {
        changeImage(-1);
    }

    if (key === "d") {
        changeImage(1);
    }

});


/* =========================================
   11. INITIALIZE PORTFOLIO
========================================= */

showTab(0);

