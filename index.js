// 1. Global Scope Variables
// burgers: Globally-scoped constant array.
const burgers = ['Hamburger', 'Cheeseburger'];

// featuredDrink: Globally-scoped variable, declared with let for reassignability.
let featuredDrink = 'Strawberry Milkshake';

// 2. addBurger() function
function addBurger() {
  // newBurger: Function-scoped constant, only accessible within this function.
  const newBurger = 'Flatburger';
  // Accessing and modifying the global 'burgers' array.
  burgers.push(newBurger);
}

// 3. if(true) block
if (true) {
  // anotherNewBurger: Block-scoped constant, only accessible within this if block.
  const anotherNewBurger = 'Maple Bacon Burger';
  // Accessing and modifying the global 'burgers' array.
  burgers.push(anotherNewBurger);
}

// 4. changeFeaturedDrink() function
function changeFeaturedDrink() {
  // Reassigning the value of the globally-scoped 'featuredDrink' variable.
  featuredDrink = 'The JavaShake';
}
