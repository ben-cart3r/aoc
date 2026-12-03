import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { part1, part2 } from './index.ts'

const sample1 = `#...#
.....
.....
.....
#...#`

const sample2 = `.#..#
.....
.....
.#..#
.....`

const sample3 = `.....
.....
.##..
.##..
.....`

const sample4 = `#.###
.##.#
##.##
.#.#.
.##.#`

const sample5 = `#..#
.##.
.##.
#..#`

const sample6 = `#####
#####
#####
#####
#####`

const sample7 = `.#...
....#
.....
#....
...#.`

const sample8 = `..#..
.....
#...#
.....
..#..`

const sample9 = `#.###
.##.#
##.##
.#.#.
.##.#`

describe('2026 - Day 3', () => {
  describe('part1', () => {
    it('should solve for sample data', () => {
      const result = part1(sample1)

      assert.equal(result, '1')
    })

    it('should solve for sample data', () => {
      const result = part1(sample2)

      assert.equal(result, '1')
    })

    it('should solve for sample data', () => {
      const result = part1(sample3)

      assert.equal(result, '1')
    })

    it('should solve for sample data', () => {
      const result = part1(sample4)

      assert.equal(result, '1')
    })

    it('should solve for sample data', () => {
      const result = part1(sample5)

      assert.equal(result, '2')
    })

    it('should solve for sample data', () => {
      const result = part1(sample6)

      assert.equal(result, '30')
    })
  })

  describe('part2', () => {
    it('should solve for sample data', () => {
      const result = part2(sample1)

      assert.equal(result, '1')
    })

    it('should solve for sample data', () => {
      const result = part2(sample7)

      assert.equal(result, '1')
    })

    it('should solve for sample data', () => {
      const result = part2(sample8)

      assert.equal(result, '1')
    })

    it('should solve for sample data', () => {
      const result = part2(sample9)

      assert.equal(result, '5')
    })
  })
})
