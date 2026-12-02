import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { part1, part2 } from './index.ts'

describe('2026 - Day 2', () => {
  describe('part1', () => {
    it('should solve for sample data', () => {
      const result = part1('roygbv')

      assert.equal(result, '11')
    })

    it('should solve for sample data', () => {
      const result = part1('vbgyor')

      assert.equal(result, '30')
    })

    it('should solve for sample data', () => {
      const result = part1('vvvvvv')

      assert.equal(result, '35')
    })
  })

  describe('part2', () => {
    it('should solve for sample data', () => {
      const result = part2('rybryb')

      assert.equal(result, '32')
    })

    it('should solve for sample data', () => {
      const result = part2('vrvbvg')

      assert.equal(result, '33')
    })

    it('should solve for sample data', () => {
      const result = part2('roygbvroygbvroygbv')

      assert.equal(result, '103')
    })
  })
})
