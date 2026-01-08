// let cat = {
//   eyes: 2,
//   legs: 4,
//   name: "Bandit",
//   speak() {
//     console.log(`Hello, my name is ${this.name}`);
//   },
//   speakAbunch() {
//     this.speak();
//     this.speak();
//     this.speak();
//   },
// };

// const person = {
//   name: {
//     first: 'Elyan',
//     last: 'Kemble',
//   },
//   age: 32,
//   location: {
//     city: 'Garland',
//     state: 'Texas',
//     zip: 75040
//   },
//   occupation: 'Front-End Developer',
//   introduce() {
//     console.log(`Hello, my name is ${this.name.first} ${this.name.last}, and I'm a ${this.age}-year-old ${this.occupation} from ${this.location.city}, ${this.location.state}!`);
//   }
// }

// person.introduce();

// Instantiate the animal class
class Animal {
  static hungry(){
    console.log('Animal is hungry and looking for food')
  }
  // Special function that tells the class, what parameters to expect AND how to use them to create an object
  constructor(eyes, legs, isAwake, isMoving) {
    this.eyes = eyes;
    this.legs = legs;
    this.isAwake = isAwake;
    this.isMoving = isMoving;
  }
  sleep() {
    this.isAwake = false;
  }
  wake() {
    this.isAwake = true;
  }
  sit() {
    this.isMoving = false;
  }
  walk() {
    this.isMoving = true;
  }
  speak(sound) {
    console.log(sound);
  }
  toString() {
    return `This Animal has ${this.eyes} eyes and ${this.legs} legs. It ${
      this.isAwake ? "is" : "is not"
    } awake, and ${this.isMoving ? "is" : "is not"} moving.`;
  }
}

// Instantiation to create an object from the class
const animal1 = new Animal(2, 4, false, false);
const animal2 = new Animal(2, 4, false, false);

animal1.wake();
animal1.walk();

// animal1 is an instance of the class
// when printing an object made from a class, it will say the class before the object itself.
// console.log(animal2);

// Extended classes ------------------------------------------
class Cat extends Animal {
  static bother(){
    console.log('Cat craves attention and food and wont leave me alone')
  }
  constructor(fur, isAwake, isMoving) {
    super(2, 4, isAwake, isMoving);
    this.fur = fur;
  }

  speak() {
    super.speak("Meow....");
  }
}

class Dog extends Animal {
  //constructor of the current class, ALWAYS represents ALL the args you will accept when creating a new obj
  constructor(fur, isAwake, isMoving) {
    //calls constructor of animal
    super(2, 4, isAwake, isMoving);
    this.fur = fur;
  }

  alive() {
    super.wake();
    super.walk();
  }

  speak() {
    super.speak('Woof...')
  }
}

class Cow extends Animal {
  constructor(hair, isAwake, isMoving) {
    super(2, 4, isAwake, isMoving);
    this.hair = hair;
  }

  speak() {
    super.speak("Mor chikin");
  }
}

let lassie = new Dog("Yellow", false, false);

console.log(lassie.toString());

lassie.alive();

lassie.sit();

lassie.fur = 'black and white'
console.log(lassie.fur);

const cat1 = new Cat("Orange", true, false);
const cat2 = new Cat("Black and White", false, false);
const dog1 = new Dog("Gold", true, true);
const cow1 = new Cow("Brown", true, false);


Cat.bother()