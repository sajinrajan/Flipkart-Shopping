document.addEventListener("DOMContentLoaded", function () {
    const toggleBtn = document.querySelector(".menu-toggle");
    const mobileMenu = document.querySelector(".mobile-responsive");

    toggleBtn.addEventListener("click", function () {
        mobileMenu.classList.toggle("active");
    });
});