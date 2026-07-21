import { describe, expect, it } from 'vitest'
import { exampleTemplates } from './examples'

describe('example provenance', () => {
  it('publishes only examples with approved commercial provenance', () => {
    for (const example of exampleTemplates) {
      expect(example.provenance.status).toBe('approved')
      expect(example.provenance.commercialUse).toBe(true)
      expect(example.provenance.evidence).not.toBe('')
      expect(example.provenance.createdAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })
})
