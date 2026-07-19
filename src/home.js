export function createHomePage() {
    const home = document.createElement("div");
    home.classList.add("home");

    const heading = document.createElement("h1");
    heading.classList.add("heading-h1");
    heading.textContent = "Odin REst-Aurant";

    const descriptionBlock = document.createElement("p");
    descriptionBlock.classList.add("description-block");
    descriptionBlock.textContent =
        "Lorem ipsum dolor sit amet consectetur adipisicing elit. Rerum sequi commodi vero architecto asperiores ut quisquam? Ipsum saepe rem velit, nostrum praesentium est quos illum impedit culpa cumque blanditiis sint.";

    const hours = document.createElement("p");
    hours.textContent = "🕒 Open: 10:00 AM – 10:00 PM";

    const address = document.createElement("p");
    address.textContent = "📍 123 Odin Street, Kanpur";

    // Append all elements to the home container
    home.append(heading, descriptionBlock, hours, address);

    return home;
}