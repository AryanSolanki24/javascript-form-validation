
// Get form and input elements
const form = document.getElementById("registrationForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");
const cardNumber = document.getElementById("cardNumber");
const address = document.getElementById("address");

const successMessage = document.getElementById("successMessage");

// Error message elements
const errors = {
    fullName: document.getElementById("nameError"),
    email: document.getElementById("emailError"),
    phone: document.getElementById("phoneError"),
    password: document.getElementById("passwordError"),
    confirmPassword: document.getElementById("confirmPasswordError"),
    cardNumber: document.getElementById("cardError"),
    address: document.getElementById("addressError")
};

// Show error message
function showError(input, errorElement, message) {
    errorElement.textContent = message;
    input.classList.add("invalid");
    input.classList.remove("valid");
    input.setAttribute("aria-invalid", "true");
}

// Show success for individual field
function showSuccess(input, errorElement) {
    errorElement.textContent = "";
    input.classList.remove("invalid");
    input.classList.add("valid");
    input.setAttribute("aria-invalid", "false");
}

// Validate card number using Luhn algorithm
function isValidCard(number) {
    let sum = 0;
    let alternate = false;

    for (let i = number.length - 1; i >= 0; i--) {
        let digit = Number(number[i]);

        if (alternate) {
            digit *= 2;

            if (digit > 9) {
                digit -= 9;
            }
        }

        sum += digit;
        alternate = !alternate;
    }

    return sum % 10 === 0;
}

// Validate full name
function validateName() {
    const value = fullName.value.trim();

    const namePattern = /^[\p{L}]+(?:[ '-][\p{L}]+)*$/u;

    if (value.length < 3 || !namePattern.test(value)) {
        showError(
            fullName,
            errors.fullName,
            "Enter a valid full name (minimum 3 characters)."
        );
        return false;
    }

    showSuccess(fullName, errors.fullName);
    return true;
}

// Validate email
function validateEmail() {
    const value = email.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!emailPattern.test(value)) {
        showError(
            email,
            errors.email,
            "Please enter a valid email address."
        );
        return false;
    }

    showSuccess(email, errors.email);
    return true;
}

// Validate phone number
function validatePhone() {
    const value = phone.value.trim();

    const phonePattern = /^[6-9]\d{9}$/;

    if (!phonePattern.test(value)) {
        showError(
            phone,
            errors.phone,
            "Enter a valid 10-digit Indian mobile number."
        );
        return false;
    }

    showSuccess(phone, errors.phone);
    return true;
}

// Validate password
function validatePassword() {
    const value = password.value;

    const passwordPattern =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!passwordPattern.test(value)) {
        showError(
            password,
            errors.password,
            "Use 8+ characters with uppercase, lowercase, number and special character."
        );
        return false;
    }

    showSuccess(password, errors.password);
    return true;
}

// Validate confirm password
function validateConfirmPassword() {
    if (
        confirmPassword.value === "" ||
        confirmPassword.value !== password.value
    ) {
        showError(
            confirmPassword,
            errors.confirmPassword,
            "Passwords do not match."
        );
        return false;
    }

    showSuccess(confirmPassword, errors.confirmPassword);
    return true;
}

// Validate card number
function validateCard() {
    const value = cardNumber.value.replace(/[\s-]/g, "");

    const cardPattern = /^\d{13,19}$/;

    if (!cardPattern.test(value) || !isValidCard(value)) {
        showError(
            cardNumber,
            errors.cardNumber,
            "Enter a valid card number."
        );
        return false;
    }

    showSuccess(cardNumber, errors.cardNumber);
    return true;
}

// Validate address
function validateAddress() {
    const value = address.value.trim();

    if (value.length < 10) {
        showError(
            address,
            errors.address,
            "Address must contain at least 10 characters."
        );
        return false;
    }

    showSuccess(address, errors.address);
    return true;
}

// Validate complete form
form.addEventListener("submit", function(event) {

    event.preventDefault();

    successMessage.textContent = "";

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    const isPasswordValid = validatePassword();
    const isConfirmValid = validateConfirmPassword();
    const isCardValid = validateCard();
    const isAddressValid = validateAddress();

    if (
        isNameValid &&
        isEmailValid &&
        isPhoneValid &&
        isPasswordValid &&
        isConfirmValid &&
        isCardValid &&
        isAddressValid
    ) {
        successMessage.textContent =
            "Registration successful! All details are valid.";

        form.reset();

        document.querySelectorAll(".valid").forEach(function(input) {
            input.classList.remove("valid");
        });
    } else {
        const firstInvalid = form.querySelector(".invalid");

        if (firstInvalid) {
            firstInvalid.focus();
        }
    }

});
