import { describe, it, expect } from 'vitest'
import { generateId, groupBy, deepClone, merge, unique, flatten, find, pick, omit, sortBy } from './index'

describe('data.ts', () => {
  describe('generateId', () => {
    it('should generate unique IDs', () => {
      const id1 = generateId()
      const id2 = generateId()
      expect(id1).not.toBe(id2)
    })

    it('should generate IDs with prefix', () => {
      const id = generateId('user')
      expect(id).toMatch(/^user_/)
    })

    it('should generate IDs with custom length', () => {
      const id = generateId('', 8)
      expect(id.length).toBe(8)
    })
  })

  describe('groupBy', () => {
    const users = [
      { name: 'Alice', age: 25 },
      { name: 'Bob', age: 30 },
      { name: 'Charlie', age: 25 },
      { name: 'David', age: 30 }
    ]

    it('should group by string key', () => {
      const result = groupBy(users, 'age')
      expect(result['25']).toHaveLength(2)
      expect(result['30']).toHaveLength(2)
    })

    it('should group by function key', () => {
      const result = groupBy(users, (user) => user.age > 28 ? 'old' : 'young')
      expect(result['young']).toHaveLength(2)
      expect(result['old']).toHaveLength(2)
    })
  })

  describe('deepClone', () => {
    it('should clone primitive values', () => {
      expect(deepClone(42)).toBe(42)
      expect(deepClone('test')).toBe('test')
      expect(deepClone(null)).toBe(null)
    })

    it('should clone objects', () => {
      const obj = { a: 1, b: { c: 2 } }
      const cloned = deepClone(obj)
      expect(cloned).toEqual(obj)
      expect(cloned.b).not.toBe(obj.b)
    })

    it('should clone arrays', () => {
      const arr = [1, [2, 3], { a: 4 }]
      const cloned = deepClone(arr)
      expect(cloned).toEqual(arr)
      expect(cloned[1]).not.toBe(arr[1])
      expect(cloned[2]).not.toBe(arr[2])
    })

    it('should clone dates', () => {
      const date = new Date('2024-01-01')
      const cloned = deepClone(date)
      expect(cloned).toEqual(date)
      expect(cloned).not.toBe(date)
    })
  })

  describe('merge', () => {
    it('should merge objects', () => {
      const target = { a: 1, b: { c: 2 } }
      const source = { b: { d: 3 }, e: 4 }
      const result = merge(target, source)
      expect(result).toEqual({ a: 1, b: { c: 2, d: 3 }, e: 4 })
    })

    it('should handle multiple sources', () => {
      const target = { a: 1 }
      const result = merge(target, { b: 2 }, { c: 3 })
      expect(result).toEqual({ a: 1, b: 2, c: 3 })
    })
  })

  describe('unique', () => {
    it('should remove duplicates from array', () => {
      const arr = [1, 2, 2, 3, 3, 3]
      expect(unique(arr)).toEqual([1, 2, 3])
    })

    it('should handle object arrays with key', () => {
      const arr = [
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' },
        { id: 1, name: 'Alice' }
      ]
      const result = unique(arr, 'id')
      expect(result).toHaveLength(2)
    })

    it('should return empty array for invalid input', () => {
      expect(unique(null as any)).toEqual([])
      expect(unique(undefined as any)).toEqual([])
    })
  })

  describe('flatten', () => {
    it('should flatten nested arrays', () => {
      const arr = [1, [2, [3, 4]], 5]
      expect(flatten(arr)).toEqual([1, 2, 3, 4, 5])
    })

    it('should respect depth parameter', () => {
      const arr = [1, [2, [3, 4]], 5]
      expect(flatten(arr, 1)).toEqual([1, 2, [3, 4], 5])
    })

    it('should return empty array for invalid input', () => {
      expect(flatten(null as any)).toEqual([])
    })
  })

  describe('find', () => {
    const users = [
      { id: 1, name: 'Alice' },
      { id: 2, name: 'Bob' },
      { id: 3, name: 'Charlie' }
    ]

    it('should find matching element', () => {
      const result = find(users, (user) => user.id === 2)
      expect(result).toEqual({ id: 2, name: 'Bob' })
    })

    it('should return undefined if not found', () => {
      const result = find(users, (user) => user.id === 99)
      expect(result).toBeUndefined()
    })
  })

  describe('pick', () => {
    const obj = { a: 1, b: 2, c: 3 }

    it('should pick specified keys', () => {
      const result = pick(obj, ['a', 'c'])
      expect(result).toEqual({ a: 1, c: 3 })
    })

    it('should handle missing keys', () => {
      const result = pick(obj, ['a', 'b'])
      expect(result).toEqual({ a: 1, b: 2 })
    })
  })

  describe('omit', () => {
    const obj = { a: 1, b: 2, c: 3 }

    it('should omit specified keys', () => {
      const result = omit(obj, ['b'])
      expect(result).toEqual({ a: 1, c: 3 })
    })

    it('should handle multiple keys', () => {
      const result = omit(obj, ['a', 'c'])
      expect(result).toEqual({ b: 2 })
    })
  })

  describe('sortBy', () => {
    const users = [
      { name: 'Bob', age: 30 },
      { name: 'Alice', age: 25 },
      { name: 'Charlie', age: 35 }
    ]

    it('should sort by key in ascending order', () => {
      const result = sortBy(users, 'age')
      expect(result).toEqual([
        { name: 'Alice', age: 25 },
        { name: 'Bob', age: 30 },
        { name: 'Charlie', age: 35 }
      ])
    })

    it('should sort by key in descending order', () => {
      const result = sortBy(users, 'age', 'desc')
      expect(result).toEqual([
        { name: 'Charlie', age: 35 },
        { name: 'Bob', age: 30 },
        { name: 'Alice', age: 25 }
      ])
    })

    it('should sort by string key', () => {
      const result = sortBy(users, 'name')
      expect(result[0].name).toBe('Alice')
    })
  })
})