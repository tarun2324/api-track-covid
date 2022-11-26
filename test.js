// class Employee {
//   constructor(fn,ln){
//     this.fn = fn;
//     this.ln= ln;
//   }
//   getFullName(){
//     return this.fn + " " + this.ln
//   }
// }


// class Manager extends Employee {
//   constructor(fn,ln, staff) {
//     super(fn,ln)
//     this.staff = staff
//   }
//   display() {
//     console.log(this.getFullName() +" has a staff of " + this.staff)
//   }
// }

// var mgr = new Manager("Jane", "Dow", 5)
// mgr.display();


// let calc2 = z => z*10
// let calc1 = (x,y) => x*y + calc2(x)

// console.log(calc1.call(this, 2,3));
// console.log(calc1.apply([2,3]));
// console.log(calc1.apply(this,[2,3]));
// console.log(calc1.call(this,[2,3]));

// add = (x,y, ...args) => {
//   let result= x+y
//   for (let iterator of args) {
//     result += iterator
//   }
//   return result
// }

// add(1,2)


class Employee {
  constructor(name){
    this.name = name;
  }
  static getFullName(name){
    console.log(name);
  }
}

const sq = new Employee("Circle")

// sq.getFullName(this.name)
Employee.getFullName(this.name)
Employee.getFullName(sq.name)
// Employee.getFullName(sq)
sq.getFullName(sq.name)