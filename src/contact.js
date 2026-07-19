export function createContactPage() {
    const contact = document.createElement("div");
    contact.classList.add("contact-container");

    // Name
    const nameLabel = document.createElement("label");
    nameLabel.classList.add("name-label");
    nameLabel.textContent = "Name:";
    nameLabel.setAttribute("for", "name");

    const nameInput = document.createElement("input");
    nameInput.classList.add("name-input");
    nameInput.id = "name";
    nameInput.type = "text";
    nameInput.placeholder = "Enter your name";

    // Query
    const queryLabel = document.createElement("label");
    queryLabel.classList.add("query-label");
    queryLabel.textContent = "Query:";
    queryLabel.setAttribute("for", "query");

    const queryInput = document.createElement("textarea");
    queryInput.classList.add("query-input");
    queryInput.id = "query";
    queryInput.placeholder = "Write your query";

    // Submit button
    const submitBtn = document.createElement("button");
    submitBtn.classList.add("submit-btn");
    submitBtn.textContent = "Submit";

    contact.append(
        nameLabel,
        nameInput,
        queryLabel,
        queryInput,
        submitBtn
    );

    return contact;
}