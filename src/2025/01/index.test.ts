import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { part1, part2 } from './index.ts'

const data = `L68
L30
R48
L5
R60
L55
L1
L99
R14
L82`

describe('202X - Day X', () => {
  describe('part1', () => {
    it('should solve for sample data', () => {
      const result = part1(data)

      assert.equal(result, '3')
    })
  })

  describe('part2', () => {
    it('should solve for sample data', () => {
      const result = part2(data)

      assert.equal(result, '6')
    })
  })
})
