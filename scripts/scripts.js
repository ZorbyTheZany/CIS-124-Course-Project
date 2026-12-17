let contactForm = document.querySelector("#contactForm");
contactForm.addEventListener("submit", checkForm);

function checkForm(event) {
    let fullName = contactForm.fullName.value;
    if (fullName.length < 5 || fullName.length > 50) {
        console.log("Name length out of range");
        event.preventDefault();
    }

}

/*
    let passwordCreate = contactForm.passwordCreate.value;
    let passwordReenter = contactForm.passwordReenter.value;

    if (passwordReenter !== passwordCreate) {
        console.log("Passwords must match.");
        event.preventDefault();
    }
        */