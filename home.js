document.addEventListener("DOMContentLoaded", () => {
    // Authentication buttons
    const loginButton = document.getElementById("login");
    const registerButton = document.getElementById("register");

    // Navigation links
    const homeLink = document.getElementById("home");
    const featuresLink = document.getElementById("features");
    const howItWorksLink = document.getElementById("how-it-works");
    const aboutUsLink = document.getElementById("about-us");
    
    // Call to action button
    const getStartedButton = document.getElementById("getstarted");

    // --- Authentication Listeners ---
    if (loginButton) {
        loginButton.addEventListener("click", () => {
            window.location.href = "login.html"; 
        });
    }

    if (registerButton) {
        registerButton.addEventListener("click", () => {
            window.location.href = "login.html"; // Assuming same auth page or change to "register.html"
        });
    }

    // --- Navigation Listeners ---
    if (homeLink) {
        homeLink.addEventListener("click", () => {
            window.location.href = "index.html"; // Or "home.html"
        });
    }

    if (featuresLink) {
        featuresLink.addEventListener("click", () => {
            window.location.href = "features.html"; 
        });
    }

    if (howItWorksLink) {
        howItWorksLink.addEventListener("click", () => {
            window.location.href = "how-it-works.html"; 
        });
    }

    if (aboutUsLink) {
        aboutUsLink.addEventListener("click", () => {
            window.location.href = "about.html"; 
        });
    }

    // --- CTA Listener ---
    if (getStartedButton) {
        getStartedButton.addEventListener("click", () => {
            window.location.href = "main.html"; // Usually directs new users to sign up/login
        });
    }
});