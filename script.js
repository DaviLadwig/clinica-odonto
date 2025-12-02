function toggleMenu() {
    const nav = document.getElementById("mobileNav");
    const burger = document.querySelector(".hamburger");

    nav.classList.toggle("active");
    burger.classList.toggle("open");
}

const menuBtn = document.querySelector(".menu-btn");
const menuMobile = document.querySelector(".menu-mobile");

menuBtn.addEventListener("click", () => {
    menuMobile.classList.toggle("active");
});
