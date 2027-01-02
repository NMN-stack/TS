import * as readline from "node:readline/promises";
import * as fs from "node:fs";

type Expense = {
    name: string;
    amount: number;
    category: "food" | "transportation" | "data";
}

let expense: Expense[] = []

// if a saved file exists, use it instead of the sample list
if (fs.existsSync("expenses.json")) {
    expense = JSON.parse(fs.readFileSync("expenses.json", "utf-8"));
}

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

//Puts new expenses at the end of the list
function addExpense(list: Expense[], newExpense: Expense): void {
    list.push(newExpense);
}

console.log("New Total Expenses: " + calculateTotalExpenses(expense)); // Output: 33.00
console.log("Food: " + getTotalByCategory(expense, "food")); // Output: 20.50
console.log("Transportation: " + getTotalByCategory(expense, "transportation")); // Output: 2.50
console.log("Data: " + getTotalByCategory(expense, "data")); // Output: 10.00

// Asks one question and waits for the answer
const budget: number = 15000; // change to your monthly budget
async function askForExpense() {
    const terminal = readline.createInterface({
        input: process.stdin,
        output: process.stdout,
    });

    const name = await terminal.question("What did you buy? ");
    console.log("You bought " + name);
    const amountText = await terminal.question("How much did it cost? ");
    const amount = Number(amountText);
    console.log("It cost " + amount);
    const category = await terminal.question("What category is it? (food, transportation, data) ");
    console.log("It is in the " + category + " category");

    //only add if the price and category make sense
    if (amount > 0 && (category === "food" || category === "transportation" || category === "data")) {
        addExpense(expense, { name: name, amount: amount, category: category as Expense["category"] });
        fs.writeFileSync("expenses.json", JSON.stringify(expense, null, 2));
        console.log("New Total Expenses: " + calculateTotalExpenses(expense));
        const spent: number = calculateTotalExpenses(expense);
            if (spent > budget) {
                console.log("🚨 Over budget by " + (spent - budget));
            } else if (spent >= budget * 0.8) {
                console.log("⚠️ Over 80% used. Left: " + (budget - spent));
            } else {
                console.log("✅ Left: " + (budget - spent));
            }
    } else {
        console.log("Invalid expense details. Please check the price and category.");
    }
    terminal.close();

}

askForExpense();

//remembering your expenses
