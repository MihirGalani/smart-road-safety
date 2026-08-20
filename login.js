// ==============================
// Switch Forms
// ==============================

function showRegister() {

    document
        .getElementById("loginForm")
        .classList.remove("active");

    document
        .getElementById("registerForm")
        .classList.add("active");
}


function showLogin() {

    document
        .getElementById("registerForm")
        .classList.remove("active");

    document
        .getElementById("loginForm")
        .classList.add("active");
}


// ==============================
// Show / Hide Password
// ==============================

function togglePassword(id, button) {

    const password =
        document.getElementById(id);

    if (password.type === "password") {

        password.type = "text";

        button.textContent = "Hide";

    } else {

        password.type = "password";

        button.textContent = "Show";
    }
}


// ==============================
// Email Validation
// ==============================

function validEmail(email) {

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

}


// ==============================
// Password Strength
// ==============================

const registerPassword =
    document.getElementById("registerPassword");


registerPassword.addEventListener(
    "input",
    function () {

        const password = this.value;

        const bar =
            document.getElementById("strengthBar");

        const text =
            document.getElementById(
                "passwordStrengthText"
            );


        let strength = 0;


        if (password.length >= 8)
            strength++;

        if (/[A-Z]/.test(password))
            strength++;

        if (/[a-z]/.test(password))
            strength++;

        if (/[0-9]/.test(password))
            strength++;

        if (/[^A-Za-z0-9]/.test(password))
            strength++;


        if (password.length === 0) {

            bar.style.width = "0%";

            text.textContent = "";

        }

        else if (strength <= 2) {

            bar.style.width = "35%";

            text.textContent = "Weak password";

        }

        else if (strength <= 4) {

            bar.style.width = "70%";

            text.textContent = "Medium password";

        }

        else {

            bar.style.width = "100%";

            text.textContent = "Strong password";

        }

    }
);


// ==============================
// Registration
// ==============================

const registerForm =
    document.getElementById("registerForm");


registerForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const name =
            document.getElementById("name");

        const email =
            document.getElementById("registerEmail");

        const password =
            document.getElementById("registerPassword");

        const confirmPassword =
            document.getElementById("confirmPassword");

        const terms =
            document.getElementById("terms");


        let valid = true;


        // Name

        if (name.value.trim().length < 3) {

            showError(
                name,
                "nameError",
                "Enter at least 3 characters"
            );

            valid = false;

        } else {

            showSuccess(name, "nameError");

        }


        // Email

        if (!validEmail(email.value)) {

            showError(
                email,
                "registerEmailError",
                "Enter a valid email address"
            );

            valid = false;

        } else {

            showSuccess(
                email,
                "registerEmailError"
            );

        }


        // Password

        if (password.value.length < 8) {

            showError(
                password,
                "registerPasswordError",
                "Password must contain at least 8 characters"
            );

            valid = false;

        } else {

            showSuccess(
                password,
                "registerPasswordError"
            );

        }


        // Confirm Password

        if (
            confirmPassword.value !==
            password.value ||
            confirmPassword.value === ""
        ) {

            showError(
                confirmPassword,
                "confirmPasswordError",
                "Passwords do not match"
            );

            valid = false;

        } else {

            showSuccess(
                confirmPassword,
                "confirmPasswordError"
            );

        }


        // Terms

        const termsError =
            document.getElementById("termsError");


        if (!terms.checked) {

            termsError.textContent =
                "You must accept the terms";

            valid = false;

        } else {

            termsError.textContent = "";

        }


        // Success

        if (valid) {

            alert(
                "Registration successful!"
            );

            registerForm.reset();

            document.getElementById(
                "strengthBar"
            ).style.width = "0%";

            document.getElementById(
                "passwordStrengthText"
            ).textContent = "";

            showLogin();

        }

    }
);


// ==============================
// Login
// ==============================

const loginForm =
    document.getElementById("loginForm");


loginForm.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        const email =
            document.getElementById("loginEmail");

        const password =
            document.getElementById("loginPassword");


        let valid = true;


        // Email

        if (!validEmail(email.value)) {

            showError(
                email,
                "loginEmailError",
                "Enter a valid email address"
            );

            valid = false;

        } else {

            showSuccess(
                email,
                "loginEmailError"
            );

        }


        // Password

        if (password.value.length < 8) {

            showError(
                password,
                "loginPasswordError",
                "Password must contain at least 8 characters"
            );

            valid = false;

        } else {

            showSuccess(
                password,
                "loginPasswordError"
            );

        }


        if (valid) {

            alert("Login successful!");

            // Backend API can be called here.

        }

    }
);


// ==============================
// Error Function
// ==============================

function showError(
    input,
    errorId,
    message
) {

    input.classList.add("error");

    input.classList.remove("success");

    document.getElementById(errorId)
        .textContent = message;

}


// ==============================
// Success Function
// ==============================

function showSuccess(
    input,
    errorId
) {

    input.classList.remove("error");

    input.classList.add("success");

    document.getElementById(errorId)
        .textContent = "";

}