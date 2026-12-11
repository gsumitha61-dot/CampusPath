const form = document.querySelector("form");

form.addEventListener("submit",function(event) {
    event.preventDefault();
    const fullname = document.getElementById("fullname").value.trim();

    if (fullname === "") {
    alert("Please enter your full name.");
    return;
}

const email = document.getElementById("email").value.trim();

if (email === "") {
    alert("Please enter your email address.");
    return;
}
if (!email.includes("@")) {
    alert("Please enter a valid email address.");
    return;
}
const password = document.getElementById("password").value;

if (password.length < 8) {
    alert("Password must contain at least 8 characters.");
    return;
}

const college = document.getElementById("collegename").value.trim();

if (college === "") {
    alert("Please enter your college name.");
    return;
}

    alert("Registration successful! Welcome to CampusPath.");

});