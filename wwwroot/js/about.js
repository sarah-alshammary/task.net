document.addEventListener("DOMContentLoaded", function () {

    const form = document.querySelector(".about-form");

    form.addEventListener("submit", function (e) {

        const email = document.querySelector(".email-input").value;
        const password = document.querySelector(".password-input").value;

        if (email === "" || password === "") {
            e.preventDefault();
            alert("Please fill all fields");
        }
    });

});
