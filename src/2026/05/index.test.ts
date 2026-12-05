import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { part1, part2 } from './index.ts'

const data = '[9] [*9] [/2] [1->9] [oct] [bksp]'

describe('202X - Day X', () => {
  describe('part1', () => {
    it('should solve for sample data', () => {
      const result = part1(data)

      assert.equal(result, '4268')
    })
  })

  describe('part2', () => {
    it('should solve for sample data', () => {
      const result = part2(data)

      assert.equal(result, '35332647')
    })
  })
})
