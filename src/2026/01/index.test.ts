import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { part1, part2 } from './index.ts'

const data = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`

describe('2026 - Day 1', () => {
  describe('part1', () => {
    it('should solve for sample data', () => {
      const result = part1(data)

      assert.equal(result, '186276')
    })
  })

  describe('part2', () => {
    it('should solve for sample data', () => {
      const result = part2(data)

      assert.equal(result, '193050')
    })
  })
})
