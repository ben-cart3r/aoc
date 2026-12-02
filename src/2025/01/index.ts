import { readFileSync } from 'node:fs'

const getPassword = (input: string, part1: boolean = true) => {
  const rotations = input.split('\n')
  let cursor = 50
  let count = 0

  for (const rotation of rotations) {
    const dir = rotation[0]
    const dist = parseInt(rotation.slice(1), 10)

    for (let i = 0; i < dist; i = i + 1) {
      cursor = dir === 'L' ? cursor - 1 : cursor + 1

      if (cursor < 0) {
        cursor = 99
      }

      if (cursor > 99) {
        cursor = 0
      }

      if (!part1) {
        if (cursor === 0) {
          count = count + 1
        }
      }
    }

    if (part1) {
      if (cursor === 0) {
        count = count + 1
      }
    }
  }

  return count.toString()
}

export const part1 = (input: string) => {
  return getPassword(input)
}

export const part2 = (input: string) => {
  return getPassword(input, false)
}

if (process.argv[1] === import.meta.filename) {
  const input = readFileSync(new URL('./input.txt', import.meta.url), 'utf8')

  console.log('Part 1:', part1(input))
  console.log('Part 2:', part2(input))
}
