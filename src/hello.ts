console.log("Hello, TypeScript!");
console.log("This is a simple TypeScript program.");
console.log("TypeScript is basically JavaScript with type annotations.It corrects the shortcomings of Javascript");

let sales: number = 123_456_789;
let course: string = "TypeScript";
let is_published: boolean = true;
let level: any;

function render(document : any) {
    console.log(document);
}

//Array of numbers
let numbers: number[] = [1, 2, 3, 4, 5];
console.log(numbers);

numbers.forEach(n => console.log(n.toFixed(2)));

//Tuple, these are fixed length arrays where each element has a specific type
//1, "Mosh"
let user: [number, string] = [1, "Mosh"];
console.log(user);

//Enums, a list of named constants, can be used to define a set of named values
//By default, enums are number based, starting at 0
//We can also assign specific values to the enum members
enum Size { Small = 1, Medium = 2, Large = 3};
let mySize: Size = Size.Medium;
console.log(mySize);

//Functions
function calculateTax(income: number, taxYear: number): number {
    if (taxYear < 2022)
        return income * 1.2;
    return income * 1.3;
}
console.log(calculateTax(10000, 2021));


//Always annotate your functions, parameters and return types, this will help you catch errors early and make your code more readable


//Objects, this is how we define an object type in TypeScript, we can also use interfaces or classes to define object types
let employee: { id: number, name: string } = {
    id: 1,
    name: "John"
};
console.log(employee);

//Advanced Types Section
//Type Aliases, we can create a new name for a type using the type keyword
type Employee = {
    id: number;
    name: string;
    retire: (date: Date) => void;
};


//Union Types, we can use the | operator to define a type that can be one of several types
function kgToLbs(weight: number | string): number {
    //Narrowing, we can use the typeof operator to check the type of a variable and narrow it down to a specific type
    if (typeof weight === "number")
        return weight * 2.2;
    else
        return parseInt(weight) * 2.2;
}
console.log(kgToLbs(70)); // Output: 154
console.log(kgToLbs("70")); // Output: 154


//Intersection Types, we can use the & operator to combine multiple types into one
type Draggable = {
    drag: () => void;
};

type Resizable = {
    resize: () => void;
};

type UIWidget = Draggable & Resizable; // UIWidget is now a type that has both drag and resize methods

let textBox: UIWidget = {
    drag: () => console.log("Dragging..."),
    resize: () => console.log("Resizing...")
};


//Literal Types, we can use literal types to define a type that can only have a specific value
//literal(exact, specific)
type Quantity = 50 | 100; // Quantity can only be 50 or 100
let quantity: Quantity = 100; //thus made use of type alias to define a literal type


//Nullable Types, we can use the ? operator to define a type that can be null or undefined
function greet(name: string | null | undefined) {
    if (name)
        console.log(name.toUpperCase());
    else
        console.log("Hello!");
}
greet("John"); // Output: JOHN

//optional chaining, we can use the ?. operator to access a property of an object that may be null or undefined
type Customer = {
    birthday?: Date;
};
function getCustomer(id: number): Customer | null | undefined {
    return id === 0 ? null : { birthday: new Date() };
}
let customer = getCustomer(1);
//optional property access operator, we can use the ?. operator to access a property of an object that may be null or undefined
console.log(customer?.birthday?.getFullYear()); // Output: 2024