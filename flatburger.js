let burgers = ['Hamburger','Cheeseburger'];
let featuredDrink = 'Strawberry Milkshake';
function addBurger() {
    let newBurger = 'Flatburger';
    burgers.push(newBurger)
}
if (true) {
    let anotherNewBurger = 'Maple Bacon Burger';
    burgers.push(anotherNewBurger)
}
// Function to change featured drink
function changeFeaturedDrink() {
    featuredDrink = 'The JavaShake';
}
// Test the functions
addBurger();
changeFeaturedDrink();