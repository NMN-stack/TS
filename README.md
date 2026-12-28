# TS
# TypeScript Fundamentals

A small TypeScript example covering core language features, including variables,
functions, arrays, tuples, enums, objects, type aliases, unions, intersections,
literal types, nullable values, and optional chaining.

## Prerequisites

- [Node.js](https://nodejs.org/) and npm
- TypeScript and Node.js type support

Install the required packages locally:

```bash
npm install --save-dev typescript @types/node
```

## Build

Compile the source using the repository's `tsconfig.json`:

```bash
npx tsc
```

The compiler writes JavaScript, source maps, and declaration files to `dist/`.

## Run

Run the compiled program with Node.js:

```bash
node dist/hello.js
```

## Project structure

```text
src/
  hello.ts       TypeScript examples
dist/
  hello.js       Compiled JavaScript
  hello.d.ts     Generated declaration file
tsconfig.json    Strict TypeScript compiler configuration
.vscode/
  launch.json    VS Code Node.js debugging configuration
```

## VS Code

Open this repository in VS Code and use **Run and Debug** with the
`Launch Program` configuration. The configuration builds the project with
`tsconfig.json` before starting the Node.js debugger.
