export function createMenuPage() {
    const menu = document.createElement("div");
    menu.classList.add("menu-container");

    const heading = document.createElement("h1");
    heading.classList.add("menu-heading");
    heading.textContent = "🍽️ Our Menu";

    const menuItems = [
        {
            name: "Margherita Pizza",
            price: "₹299",
            description: "Classic pizza topped with mozzarella and fresh basil."
        },
        {
            name: "Veg Burger",
            price: "₹179",
            description: "Crispy vegetable patty with fresh lettuce and cheese."
        },
        {
            name: "White Sauce Pasta",
            price: "₹249",
            description: "Creamy Alfredo pasta with vegetables."
        },
        {
            name: "French Fries",
            price: "₹129",
            description: "Golden crispy fries served with ketchup."
        },
        {
            name: "Cold Coffee",
            price: "₹149",
            description: "Chilled coffee blended with ice cream."
        }
    ];

    menu.appendChild(heading);

    menuItems.forEach((item) => {
        const card = document.createElement("div");
        card.classList.add("menu-card");

        const name = document.createElement("h2");
        name.classList.add("item-name");
        name.textContent = item.name;

        const price = document.createElement("p");
        price.classList.add("item-price");
        price.textContent = item.price;

        const description = document.createElement("p");
        description.classList.add("item-description");
        description.textContent = item.description;

        card.append(name, price, description);
        menu.appendChild(card);
    });

    return menu;
}