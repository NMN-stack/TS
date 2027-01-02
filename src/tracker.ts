type Expense = {
    name: string;
    amount: number;
    category: "food" | "transportation" | "data";
}

let expense: Expense[] = [
    {
        name: "Lunch",
        amount: 15.50,
        category: "food"
    },
    {
        name: "Bus Ticket",
        amount: 2.50,
        category: "transportation"
    },
    {
        name: "Data Plan",
        amount: 10.00,
        category: "data"
    }
]

//Adds up the amount of every expense
function calculateTotalExpenses(list: Expense[]): number {
    let total: number = 0;
    for (let i = 0; i < list.length; i++) {
        const current = list[i];
        if (current){
            total += current.amount;
        }
    }
    return total;
}

//Adds up amount for one category of expense
function getTotalByCategory(list : Expense[], category : Expense["category"]): number {
    let total: number = 0;
    for (let i = 0; i < list.length; i++) {
        const current = list[i];
        if (current && current.category === category) {
            total += current.amount;
        }
    }
    return total;
}

console.log(calculateTotalExpenses(expense)); // Output: 28.00
console.log(getTotalByCategory(expense, "food")); // Output: 15.50
console.log(getTotalByCategory(expense, "transportation")); // Output: 2.50
console.log(getTotalByCategory(expense, "data")); // Output: 10.00