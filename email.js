// Initialize EmailJS
(function(){
    emailjs.init("MmnETFdmx-ISUoJAE"); // replace this
})();

const form = document.getElementById("contact-form");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    emailjs.sendForm(
        "service_41zfz0t",   // replace
        "template_a3wo1vg",  // replace
        this
    )
    .then(function() {
        alert("✅ Message sent successfully!");
        form.reset();
    }, function(error) {
        alert("❌ Failed to send message!");
        console.log(error);
    });
});