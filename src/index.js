import "./styles.css";
import { createHomePage } from "./home.js";

const content = document.querySelector("#content");

const homeBtn = document.querySelector("#home-btn");
homeBtn.addEventListener("click", () => {
    content.textContent = "";
    content.appendChild(createHomePage());
})

