// Class = template/factory for objects

// When defining a class, start with the class keyword
// the name of a class should ALWAYS be capatilzed
class Ship {
  // 1
  // Constructors are special functions that allow us to accept parameters and create objects
  constructor(name, hull, firepower, accuracy) {
    // 2
    this.name = name;
    this.hull = hull;
    this.firepower = firepower;
    this.accuracy = accuracy;
  }
  // All methods for a class go UNDER the constructor
  attack(otherBoat) {
    let chance = Math.random();

    if (chance < this.accuracy) {
      otherBoat.hull = otherBoat.hull - this.firepower;
      console.log(`Success you hit the ${otherBoat.name}!`);
    } else {
      console.log(`You missed ${otherBoat.name}`);
    }
  }
}

// Create subclass, class that inherits traits from its parent
// will be identical to the parent BUT add in additional features
class GoodGuy extends Ship {
  constructor(name) {
    super(name, 100, 20, 0.7);
  }

  bigCannons(otherBoat) {
    let chance = Math.random();

    if (chance < this.accuracy) {
      otherBoat.hull = otherBoat.hull - 40;
      console.log(`Success you hit the ${otherBoat.name} with your cannons!`);
    } else {
      console.log(`You missed ${otherBoat.name}`);
    }
  }
}

// Creating an objct from a class.
//  // You create a variable to cache/save it in.
//  // use new keyword and name of class
let blackPearl = new GoodGuy("Black Pearl");
let queenAnnesRevenge = new Ship("Queen Annes Revenge", 75, 10, 0.4);

let badGuys = [];

for (let i = 0; i < 10; i++) {
  let name = `Bad Guy ${i + 1}`;
  let hull = Math.ceil(Math.random() * 50) + 25;
  let firepower = Math.ceil(Math.random() * 10) + 5;
  let accuracy = (Math.random() * 0.2 + 0.6).toFixed(1);

  let baddie = new Ship(name, hull, firepower, accuracy);

  badGuys.push(baddie);
}

outer: for (let i = 0; i < badGuys.length; i++) {
  let battling = true;
  while (battling) {
    if (blackPearl.hull <= 0) {
      console.log("Sorry you loose!!!!");
      break outer;
    }

    if (i > 3) {
      blackPearl.bigCannons(badGuys[i]);
    } else {
      blackPearl.attack(badGuys[i]);
    }

    if (badGuys[i].hull > 0) {
      badGuys[i].attack(blackPearl);
    }

    if (badGuys[i].hull < 0) {
      break;
    }
  }
  if (badGuys.length == i + 1 && blackPearl.hull > 0) {
    console.log(" Hooray you win!!! Defeated your pirate enemies");
  }
}
