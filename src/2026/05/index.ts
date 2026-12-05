import { readFileSync } from 'node:fs'

const pressButton = (currentValue: number, button: string): number => {
  if (button.includes('*')) {
    return currentValue * parseInt(button.substring(2, 3), 10)
  }

  if (button.includes('/')) {
    return Math.floor(currentValue / parseInt(button.substring(2, 3), 10))
  }

  if (button.includes('bksp')) {
    const str = currentValue.toString()
    if (str.length === 1) {
      return 0
    }
    return parseInt(str.slice(0, str.length - 1), 10)
  }

  if (button.includes('oct')) {
    return parseInt(currentValue.toString(8), 10)
  }

  if (button.includes('->')) {
    return parseInt(currentValue.toString().replaceAll(button.substring(1, 2), button.substring(4, 5)))
  }

  return parseInt(currentValue.toString() + button.substring(1, 2), 10)
}

export const part1 = (input: string) => {
  const instructions = input.split(' ')
  const found = new Set<number>()
  const candidates: Array<{ depth: number; value: number }> = [{ depth: 0, value: 0 }]

  while (candidates.length > 0) {
    const candidate = candidates.shift()!

    if (candidate.depth < 3) {
      for (const instruction of instructions) {
        const newCandidate = pressButton(candidate.value, instruction)

        if (!found.has(newCandidate)) {
          candidates.push({ depth: candidate.depth + 1, value: newCandidate })
          found.add(newCandidate)
        }
      }
    }
  }

  return [...found.values()].reduce((acc, val) => acc + val, 0).toString()
}

export const part2 = (input: string) => {
  const instructions = input.split(' ')
  const found = new Set<number>()
  const candidates: Array<number> = [0]

  while (candidates.length > 0) {
    const candidate = candidates.shift()!

    for (const instruction of instructions) {
      const newCandidate = pressButton(candidate, instruction)

      if (newCandidate < 10000 && !found.has(newCandidate)) {
        candidates.push(newCandidate)
        found.add(newCandidate)
      }
    }
  }

  return [...found.values()].reduce((acc, val) => acc + val, 0).toString()
}

if (process.argv[1] === import.meta.filename) {
  const input = readFileSync(new URL('./input.txt', import.meta.url), 'utf8')

  console.log('Part 1:', part1(input))
  console.log('Part 2:', part2(input))
}
