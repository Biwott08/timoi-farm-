const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

menuToggle.addEventListener("click", function () {

    navbar.classList.toggle("active");

    if (navbar.classList.contains("active")) {
        menuToggle.innerHTML = "&times;";
        menuToggle.setAttribute("aria-label", "Close navigation");
    } else {
        menuToggle.innerHTML = "&#9776;";
        menuToggle.setAttribute("aria-label", "Open navigation");
    }

});


const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("active");

        menuToggle.innerHTML = "&#9776;";
        menuToggle.setAttribute("aria-label", "Open navigation");

    });

});


const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


const whatsappNumber = "254724982511";

console.log("Tumoi Dairy Farm website loaded successfully.");
console.log("WhatsApp Contact: " + whatsappNumber);