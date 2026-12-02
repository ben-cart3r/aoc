import { readFileSync } from 'node:fs'

const sequence = 'roygbv'

const calculateDistance = (instructions: Array<string>) => {
  let count = 0
  let pos = 0

  for (const instruction of instructions) {
    for (let i = 0; i < sequence.length; i = i + 1) {
      count = count + 1
      if (pos + 1 > sequence.length - 1) {
        pos = 0
      } else {
        pos = pos + 1
      }
      if (sequence[pos] === instruction) {
        break
      }
    }
  }

  return count
}

const sort = (instructions: Array<string>) => {
  const sorted: Array<string> = []
  let current = 'r'

  while (instructions.length > 0) {
    for (let i = 6; i > 0; i = i - 1) {
      const cursor = sequence.indexOf(current)
      const testPosition = (cursor + i) % sequence.length
      const index = instructions.findIndex((char) => char === sequence[testPosition])

      if (index > -1) {
        current = instructions[index]!
        sorted.push(current)
        instructions.splice(index, 1)
        break
      }
    }
  }

  return sorted
}

export const part1 = (input: string) => {
  return calculateDistance(input.split('')).toString()
}

export const part2 = (input: string) => {
  return calculateDistance(sort(input.split(''))).toString()
}

if (process.argv[1] === import.meta.filename) {
  const input = readFileSync(new URL('./input.txt', import.meta.url), 'utf8')

  console.log('Part 1:', part1(input))
  console.log('Part 2:', part2(input))
}
