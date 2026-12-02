document.getElementById("contactForm").addEventListener("submit", function(event) {

    let name = document.getElementById("ninaName").value;

    if (name.length < 2) {
        alert("Please enter your full name.");
        event.preventDefault();
    }

});