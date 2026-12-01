import { readFileSync } from 'node:fs'

const countOccurrences = (input: string) => {
  const lines = input.split('\n')
  const counts: Array<{ key: string; count: number }> = []

  for (const line of lines) {
    const existing = counts.find((value) => value.key === line)

    if (existing) {
      existing.count += 1
    } else {
      counts.push({ key: line, count: 1 })
    }
  }

  return counts
}

export const part1 = (input: string) => {
  const counts = countOccurrences(input)

  counts.sort((a, b) => b.count - a.count)

  return (parseInt(counts[0]!.key, 10) * parseInt(counts[1]!.key, 10) * parseInt(counts[2]!.key, 10)).toString()
}

export const part2 = (input: string) => {
  const counts = countOccurrences(input)

  counts.sort((a, b) => a.count - b.count)

  return (parseInt(counts[0]!.key, 10) * parseInt(counts[1]!.key, 10) * parseInt(counts[2]!.key, 10)).toString()
}

if (process.argv[1] === import.meta.filename) {
  const input = readFileSync(new URL('./input.txt', import.meta.url), 'utf8')

  console.log('Part 1:', part1(input))
  console.log('Part 2:', part2(input))
}
