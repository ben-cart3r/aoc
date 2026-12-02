# Advent of Code

My [Advent of Code](https://adventofcode.com/) solutions in TypeScript.

Solutions run directly with Node.js 26, without compiling TypeScript or using a separate runner.

## Setup

```sh
nvm use
npm ci
```

If Node.js 26 is not installed, run `nvm install` first.

## Project structure

Solutions are organised by year and day:

```text
src/
  2026/
    01/
      index.ts
      index.test.ts
      input.txt  # local only; ignored by Git
```

## Run a solution

Save your puzzle input as `src/2026/01/input.txt`, then run:

```sh
node src/2026/01/index.ts
```

The input path is relative to the solution file, so the command can be run from the repository root.

## Create a new solution

Create a new directory with a template solution and test file:

```sh
YEAR="2025"; DAY="03"; mkdir -p src/$YEAR/$DAY && cp src/template/* src/$YEAR/$DAY
```

## Tests and checks

```sh
npm test             # Run tests using Node's built-in test runner
npm run typecheck    # Check TypeScript without generating files
npm run lint         # Check ESLint rules and Prettier formatting
npm run lint:fix     # Automatically fix supported lint and formatting issues
```

Tests use `node:test` and `node:assert/strict`.

## Notes
- Disabled GitHub Copilot for this repository.
