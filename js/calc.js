"use strict";

class Calculator {
   validateInputData(firstValue, secondValue) {
      if (isNaN(firstValue) || isNaN(secondValue) ) {
         alert('Both values must be a number');
         return false;
      }

      return true;
   }

   prepareNumber(number) {
      return +number;
   }
}

Calculator.prototype.add = function (firstAddition, secondAddition) {
   if (this.validateInputData(firstAddition, secondAddition)) {
      return this.prepareNumber(firstAddition) + this.prepareNumber(secondAddition);
   }
}

Calculator.prototype.subtract = function (firstAddition, secondAddition) {
   if (this.validateInputData(firstAddition, secondAddition)) {
      return this.prepareNumber(firstAddition) - this.prepareNumber(secondAddition);
   }
}

Calculator.prototype.multiply = function (firstAddition, secondAddition) {
   if (this.validateInputData(firstAddition, secondAddition)) {
      return this.prepareNumber(firstAddition) * this.prepareNumber(secondAddition);
   }
}

Calculator.prototype.divide = function (firstAddition, secondAddition) {
   if (this.validateInputData(firstAddition, secondAddition)) {
      if (this.prepareNumber(secondAddition) === 0) {
         alert('division by 0 is prohibited');
         return;
      }

      return this.prepareNumber(firstAddition) / this.prepareNumber(secondAddition);
   }
}


const calc = new Calculator();

console.log(calc.add(5, 3)); // 8

console.log(calc.subtract(10, 4)); // 6

console.log(calc.multiply(3, 6)); // 18

console.log(calc.divide(8, 2)); // 4
