const menuItems = document.querySelectorAll("#menu li");

menuItems.forEach(item => {
    item.addEventListener("mouseenter", () => {
        item.classList.add("hover");
    });
    item.addEventListener("mouseleave", () => {
        item.classList.remove("hover");
    });
});

menuItems.forEach(item => {
    item.addEventListener("click", () => {
        menuItems.forEcach(li => li.classList.remove("active"));
        item.classList.add("active");
    });
});
/**********************************************************/
const menuItems1 = document.querySelectorAll("#menu-pro li");

menuItems1.forEach(item => {
    item.addEventListener("mouseenter", () => {
        item.classList.add("hover");
    });
    item.addEventListener("mouseleave", () => {
        item.classList.remove("hover");
    });
});

menuItems1.forEach(item => {
    item.addEventListener("click", () => {
        menuItems1.forEcach(li => li.classList.remove("active"));
        item.classList.add("active");
    });
});
/*************************************************************/
const menuItems2 = document.querySelectorAll("#menu-abo li");

menuItems2.forEach(item => {
    item.addEventListener("mouseenter", () => {
        item.classList.add("hover");
    });
    item.addEventListener("mouseleave", () => {
        item.classList.remove("hover");
    });
});

menuItems2.forEach(item => {
    item.addEventListener("click", () => {
        menuItems2.forEcach(li => li.classList.remove("active"));
        item.classList.add("active");
    });
});
/***************************************************************/
const menuItems3 = document.querySelectorAll("#menu-con li");

menuItems3.forEach(item => {
    item.addEventListener("mouseenter", () => {
        item.classList.add("hover");
    });
    item.addEventListener("mouseleave", () => {
        item.classList.remove("hover");
    });
});

menuItems3.forEach(item => {
    item.addEventListener("click", () => {
        menuItems3.forEcach(li => li.classList.remove("active"));
        item.classList.add("active");
    });
});