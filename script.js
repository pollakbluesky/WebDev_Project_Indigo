document.getElementById("contactForm").addEventListener("submit", function(event) {

    let name = document.getElementById("ninaName").value.trim();

    if (name === "") {
        alert("Please enter your name.");
        event.preventDefault();
    }

});