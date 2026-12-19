document.getElementById("welcomeButton").addEventListener("click", function() {
    alert("Welcome to Glamour World!");
});
// CONTACT FORM

document.getElementById("contactForm").addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Thank you for contacting Glamour World! We will get back to you soon.");

    this.reset();

});