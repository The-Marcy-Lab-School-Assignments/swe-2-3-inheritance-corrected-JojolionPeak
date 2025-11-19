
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

  const Jojo = new Manager('Jojo', 100000, 'SWE')
  console.log(Jojo.getDetails())
