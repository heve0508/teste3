const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("navMenu");
const toggleTheme = document.getElementById("toggleTheme");
const items = document.querySelectorAll(".albuns, .roupas, .acessórios, .outrosItens");

menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
});

toggleTheme.addEventListener("click", () => {
    document.body.classList.toggle("dark");
    toggleTheme.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

items.forEach(item => {
    const image = item.querySelector(".item-image");
    const closeBtn = item.querySelector(".close-btn");

    image.addEventListener("click", () => {
        items.forEach(otherItem => otherItem.classList.remove("expanded"));
        item.classList.add("expanded");
    });

    closeBtn.addEventListener("click", () => {
        item.classList.remove("expanded");
    });
});