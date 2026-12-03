import { readFileSync } from 'node:fs'

const checkForSquares = (grid: Array<Array<string>>, x: number, y: number) => {
  let squares = 0

  for (let i = x + 1; i < grid[0]!.length; i = i + 1) {
    if (grid[y]![i] === '#') {
      const j = y + (i - x)
      if (j < grid.length) {
        if (grid[j]![x] === '#' && grid[j]![i] === '#') {
          squares = squares + 1
        }
      }
    }
  }

  return squares
}

const checkForSquaresWithRotations = (grid: Array<Array<string>>, x: number, y: number) => {
  let squares = 0

  for (let i = 1; i < grid.length; i = i + 1) {
    for (let j = 0; j < grid.length - i; j = j + 1) {
      const nx = x + j
      const ny = y + i
      if (ny < grid.length && nx < grid[0]!.length) {
        if (grid[ny]![nx] === '#') {
          if (
            ny + j >= 0 &&
            ny + j < grid.length &&
            nx - i >= 0 &&
            nx - i < grid.length &&
            grid[ny + j]![nx - i] === '#' &&
            y + j >= 0 &&
            y + j < grid.length &&
            x - i >= 0 &&
            x - i < grid.length &&
            grid[y + j]![x - i] === '#'
          ) {
            squares = squares + 1
          }
        }
      }
    }
  }

  return squares
}

export const part1 = (input: string) => {
  const grid = input.split('\n').map((row) => row.split(''))
  let squares = 0

  for (let y = 0; y < grid.length; y = y + 1) {
    for (let x = 0; x < grid.length; x = x + 1) {
      if (grid[y]![x] === '#') {
        squares = squares + checkForSquares(grid, x, y)
      }
    }
  }

  return squares.toString()
}

export const part2 = (input: string) => {
  const grid = input.split('\n').map((row) => row.split(''))
  let squares = 0

  for (let y = 0; y < grid.length; y = y + 1) {
    for (let x = 0; x < grid.length; x = x + 1) {
      if (grid[y]![x] === '#') {
        squares = squares + checkForSquaresWithRotations(grid, x, y)
      }
    }
  }

  return squares.toString()
}

if (process.argv[1] === import.meta.filename) {
  const input = readFileSync(new URL('./input.txt', import.meta.url), 'utf8')

  console.log('Part 1:', part1(input))
  console.log('Part 2:', part2(input))
}
