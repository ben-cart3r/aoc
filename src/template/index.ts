import { readFileSync } from 'node:fs'

export const part1 = (input: string) => {
  return input
}

export const part2 = (input: string) => {
  return input
}

if (process.argv[1] === import.meta.filename) {
  const input = readFileSync(new URL('./input.txt', import.meta.url), 'utf8')

  console.log('Part 1:', part1(input))
  console.log('Part 2:', part2(input))
}
