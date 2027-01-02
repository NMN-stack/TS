# Expense Tracker

A command-line expense tracker written in TypeScript. `src/tracker.ts` loads saved expenses, accepts a new expense through the terminal, categorizes it, updates the total, and warns when the configured budget is close to or over the limit.

## Features

- Loads expenses from `expenses.json` when the file exists
- Adds expenses with a name, amount, and category
- Supports `food`, `transportation`, and `data` categories
- Calculates the total and category totals
- Saves valid expenses back to `expenses.json`
- Shows remaining budget at 80% usage and when the budget is exceeded

## Requirements

- Node.js
- npm
- TypeScript
- Node.js type definitions

Install the development dependencies:

```bash
npm install
npm install --save-dev typescript
```

## Build

Compile the TypeScript source from the repository root:

```bash
npx tsc
```

This compiles `src/tracker.ts` into `dist/tracker.js` using `tsconfig.json`.

## Run

Start the tracker with Node.js:

```bash
node dist/tracker.js
```

The program prints the current totals, then asks:

```text
What did you buy?
How much did it cost?
What category is it? (food, transportation, data)
```

Example:

```text
What did you buy? Lunch
How much did it cost? 20.50
What category is it? (food, transportation, data) food
```

An expense is accepted only when its amount is greater than zero and its category is one of the supported values. If accepted, it is appended to the expense list and written to `expenses.json` in the current working directory.

## Budget

The monthly budget is currently set in `src/tracker.ts`:

```typescript
const budget: number = 15000;
```

Change this value to use a different monthly budget. The tracker reports:

- `Over budget` when spending is above the budget
- `Over 80% used` when spending reaches at least 80% of the budget
- `Left` when spending is below 80% of the budget

## Data format

Expenses are stored as a JSON array:

```json
[
  {
    "name": "Lunch",
    "amount": 20.5,
    "category": "food"
  }
]
```

If `expenses.json` does not exist, the tracker starts with an empty expense list.

## Project structure

```text
src/
  tracker.ts       Expense tracker implementation
  hello.ts         Other TypeScript examples
dist/
  tracker.js       Compiled tracker program
tsconfig.json      Strict TypeScript compiler configuration
expenses.json      Created after the first valid expense
```
