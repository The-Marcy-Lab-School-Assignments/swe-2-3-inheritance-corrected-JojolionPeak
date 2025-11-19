# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

In your own words, define what **inheritance** is in object-oriented programming. Then, explain what benefits it provides to developers who use it. Consider what problem it solves — what would be harder or messier without inheritance?

## Response 1

  In **Object-Oriented Programming**, inheritance is when a subclass of another class is able to *use or pull from data* from it's superclass. This allows developers to **reuse** the code from a superclass without having to write it all over agin. For example, if we had a Car object that had a method to fill up it's gas and we have a subclass of the Car superclass named Ferrari, that subclass will **also have the same method without us having to write it out**. Inheritance allows us to utilize methods from the superclass that might be needed for the subclass.

---

## Prompt 2

Consider these classes:

```js
class Animal {
  eat() { return "eating"; }
}

class Dog extends Animal {
  bark() { return "woof"; }
}

class Puppy extends Dog {
  play() { return "playing"; }
}

const rex = new Puppy();
```

Explain what happens when `rex.eat()` is invoked. In your answer, describe the role of **inheritance** and the **prototype chain**.

## Response 2

  When `rex.eat()` is invoked, `"eating"` will be returned. This is because **every instance of the Animal class will return `"eating"` once `Class.eat()` is called**. Since a puppy is a type of dog, the Puppy class gains all methods that might be in the dog class. Similarly, because a dog is a kind of animal, the Dog class gains the eat() method from the Animal class, and **passes it down** onto the Puppy class.

---

## Prompt 3

Look at these classes:

```js
class Employee {
  constructor(name, salary) {
    this.name = name;
    this.salary = salary;
  }
  getDetails() {
    return `${this.name} earns $${this.salary}`;
  }
}

class Manager extends Employee {
  constructor(name, salary, department) {
    super(name, salary);
    this.department = department
  }
  getDetails() {
    return `${super.getDetails()} in ${this.department}`
  }
}
```

Complete the `Manager` class by filling in the `constructor` and `getDetails` methods. Explain why you need to use `super` in each method and what would happen if you didn't use it.

## Response 3

  You need to use `super` in your method so that you can utilize the return message from the superclass `getDetails()` method, and be able to add onto it and change it. If we didn't use `super`, we'd be rewriting some of the same code over again and that would be inefficient.
