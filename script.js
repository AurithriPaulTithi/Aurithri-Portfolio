const contactForm = document.getElementById("contactForm");
const alertButton = document.getElementById("alertButton");

if (alertButton) {
  alertButton.addEventListener("click", function () {
    alert("Thank you for visiting my portfolio!");
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const visitorName = document.getElementById("name").value.trim();
    alert("Thank you, " + visitorName + "! Your demonstration form has been submitted.");
    contactForm.reset();
  });
}
