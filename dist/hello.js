"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
console.log("Hello, TypeScript!");
console.log("This is a simple TypeScript program.");
console.log("TypeScript is basically JavaScript with type annotations.It corrects the shortcomings of Javascript");
let sales = 123456789;
let course = "TypeScript";
let is_published = true;
let level;
function render(document) {
    console.log(document);
}
//Array of numbers
let numbers = [1, 2, 3, 4, 5];
console.log(numbers);
numbers.forEach(n => console.log(n.toFixed(2)));
//Tuple, these are fixed length arrays where each element has a specific type
//1, "Mosh"
let user = [1, "Mosh"];
console.log(user);
//Enums, a list of named constants, can be used to define a set of named values
//By default, enums are number based, starting at 0
//We can also assign specific values to the enum members
var Size;
(function (Size) {
    Size[Size["Small"] = 1] = "Small";
    Size[Size["Medium"] = 2] = "Medium";
    Size[Size["Large"] = 3] = "Large";
})(Size || (Size = {}));
;
let mySize = Size.Medium;
console.log(mySize);
//Functions
function calculateTax(income, taxYear) {
    if (taxYear < 2022)
        return income * 1.2;
    return income * 1.3;
}
console.log(calculateTax(10000, 2021));
//# sourceMappingURL=hello.js.map