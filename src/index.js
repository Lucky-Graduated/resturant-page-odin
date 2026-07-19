import "./styles.css";
import { createHomePage } from "./home.js";
import {createContactPage} from "./contact.js";
import {createMenuPage} from "./menu.js";

const content = document.querySelector("#content");

const homeBtn = document.querySelector("#home-btn");
const menuBtn = document.querySelector("#menu-btn");
const contactBtn = document.querySelector("#contact-btn");

function loadPage(page) {
    content.replaceChildren(page);
}

function setActiveTab(activeButton) {
    [homeBtn, menuBtn, contactBtn].forEach((btn) => {
        btn.classList.remove("active");
    });

    activeButton.classList.add("active");
}

// Load Home page initially
loadPage(createHomePage());
setActiveTab(homeBtn);

homeBtn.addEventListener("click", () => {
    loadPage(createHomePage());
    setActiveTab(homeBtn);
});

menuBtn.addEventListener("click", () => {
    loadPage(createMenuPage());
    setActiveTab(menuBtn);
});

contactBtn.addEventListener("click", () => {
    loadPage(createContactPage());
    setActiveTab(contactBtn);
});