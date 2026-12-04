import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { part1, part2 } from './index.ts'

const data = `rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`

describe('2026 - Day 4', () => {
  describe('part1', () => {
    it('should solve for sample data', () => {
      const result = part1(data)

      assert.equal(result, '16')
    })
  })

  describe('part2', () => {
    it('should solve for sample data', () => {
      const result = part2('')

      assert.equal(result, '')
    })
  })
})
