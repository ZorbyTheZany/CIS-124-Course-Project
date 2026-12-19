let contactForm = document.querySelector("#contactForm");
contactForm.addEventListener("submit", checkForm);

function checkForm(event) {
    let fullName = contactForm.fullName.value;
    if (fullName.length < 5 || fullName.length > 50) {
        document.querySelector("#nameWarning").textContent = "Name must be between 5 and 50 characters";
        console.log("Name must be between 5 and 50 characters");
        event.preventDefault();
    }

    let emailString = contactForm.email.value;
    for (let i = 0; i < emailString.length; i++) {
        if (emailString.charAt(i) === "@") {
            if (emailString.substr(i + 1) !== "students.ccsnh.edu" && emailString.substr(i + 1) !== "ccsnh.edu" && emailString.substr(i + 1) !== "gmail.com") {
                document.querySelector("#emailWarning").textContent = "Invalid email domain. Accepted domains: gmail.com, students.ccsnh.edu, ccsnh.edu";
                console.log("Invalid email domain. Accepted domains: gmail.com, students.ccsnh.edu, ccsnh.edu");
                event.preventDefault();
            }
        }
    }

    let phoneString = contactForm.phoneNumber.value;
    if (phoneString.length !== 14
        || phoneString.charAt(0) !== "(" 
        || phoneString.charAt(4) !== ")" 
        || phoneString.charAt(9) !== "-"
        || phoneString.toLowerCase() !== phoneString.toUpperCase()) {
        document.querySelector("#phoneWarning").textContent = "Phone number must be formatted as: (333) 222-1111";
        console.log("Phone number must be formatted as: (333) 222-1111");
        event.preventDefault();
    }

    let passwordCreate = contactForm.passwordCreate.value;
    let passwordReenter = contactForm.passwordReenter.value;
    if (passwordReenter !== passwordCreate) {
        document.querySelector("#passwordWarning").textContent = "Passwords must match";
        console.log("Passwords must match.");
        event.preventDefault();
    }
    if (passwordCreate.includes(" ") || passwordReenter.includes(" ")) {
        document.querySelector("#passwordWarning").textContent = "Password must not contain any spaces";
        console.log("Password must not contain any spaces.");
        event.preventDefault();
    }


}
