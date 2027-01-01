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

console.log(calculateTotalExpenses(expense)); // Output: 18