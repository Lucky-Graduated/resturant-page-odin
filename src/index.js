import "./styles.css";

const content = document.querySelector("#content");

const heading = document.createElement("h1");
heading.textContent = "wow this is working ";

content.appendChild(heading);