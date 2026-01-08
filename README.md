# Classes & OOP
- `this` keyword -  can be used within methods of objects, `this` refers to the object the method is being called on.

## Defining a Class
-   `class` keyword, followed by the name of the class and a code block (AKA braces)
    - `class Animal {}`
-   Classes should ALWAYS begin with a capital letter

## Creating an instance (object) from the class
- `new` keyword with the name of the class.
    -   `const animal = new Animal();`
    
## Creating methods on a Class:
-   Prototype (instance) methods - methods called upon an Object that is part of a class
-   Static (class) methods

## Super Keyword:
-   `super` used within constructor calls/invokes the constructor of the parent class
-   `super` used within method, can be used to signify a running/calling/invocation of the parents classes methods

## Vocab:
-   instantiate - creating the class itself
-   instantiation - creating an object from the class
-   instance - object that WAS created from a class

-   constructor method - Special function that tells the class, what parameters to expect AND how to use them to create an object

## OOP Pillars:
-   Inheritance - objects made from classes will always inherit the same properties and methods from its parents class, and so on
-   Encapsulation - ability for an object to decide what information is shown to the outside world and what information it keeps for itself
-   Abstraction - how we see the data from an class, or hide the complexity of a process inside of a method or function. Hiding the complexity of the process. We dont have to know the process underneath to know what a function is supposed do.
-   Polymorphism