import { readFileSync } from 'node:fs'

const colours = 'roygbv'.split('')

const matches = (barcode: string, instruction: string) => {
  const repeated = instruction.repeat(Math.floor(barcode.length / instruction.length) + 1)

  return new RegExp(barcode.replaceAll('?', '.')).test(repeated)
}

const getShortestInstruction = (barcode: string) => {
  const test: Array<string> = []

  for (let i = 1; i < barcode.length + 1; ++i) {
    test.push(barcode.slice(0, i))
  }

  while (test.length > 0) {
    const current = test.shift()!

    if (current.indexOf('?') > -1) {
      for (const colour of colours) {
        test.unshift(current.replace('?', colour))
      }
    } else {
      if (matches(barcode, current)) {
        return current
      }
    }
  }

  throw new Error(`Could not solve for ${barcode}`)
}

export const part1 = (input: string) => {
  const lines = input.split('\n')

  return lines
    .map((barcode) => getShortestInstruction(barcode).length)
    .reduce((acc, v) => acc + v, 0)
    .toString()
}

export const part2 = (input: string) => {
  return ''
  // Too slow
  return getShortestInstruction(input.split('\n').join(''))?.length.toString()
}

if (process.argv[1] === import.meta.filename) {
  const input = readFileSync(new URL('./input.txt', import.meta.url), 'utf8')

  console.log('Part 1:', part1(input))
  console.log('Part 2:', part2(input))
}
