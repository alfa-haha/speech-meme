import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { basename, dirname } from 'node:path'
import { describe, expect, it } from 'vitest'
import { exampleTemplates, getExampleTemplate } from './examples'

const restoredAssetHashes: Record<string, string> = {
  'public/examples/editor/dialogue_lazy_weekend_bg.webp': 'c2dc01d4a2d10d926e3540537dc21dc30ac35d91c1c26b10ecc355ba4c03ed7e',
  'public/examples/editor/dialogue_phone_reality_bg.webp': 'e2c7cbed06083bb31c1c9865b10db15974a580d85b3772b7198132a7c4631e45',
  'public/examples/editor/dialogue_proper_quick_bg.webp': 'be0abdf01da775d12b7e942d5f0399e015574212be80a2163f3532d5f732591c',
  'public/examples/editor/dialogue_quick_question_bg.webp': '3b26367ec8e701ea504e86c497f0603fcdfa132b6804319fbb7cf353fd658c6f',
  'public/examples/editor/discord_agreening_dog_bg.webp': '71beb46de57a37e57ef0daf99336d40c7a39f93bd8f834464f437d95b1e5a8d3',
  'public/examples/editor/discord_excited_lfg_bg.webp': '2c624d80dab71484f78cef5f2ee9f086db67279b3278e40f7548c779184bd90a',
  'public/examples/editor/discord_surprised_cat_bg.webp': 'fa2f59d4c806da9052ca9208276cc09cc9a29966d568f53562fe3be1c9986b2f',
  'public/examples/editor/overlay_monday_mood_bg.webp': 'd6dc9ae230b3a1d5acd851b5d84c5e83f795a3974625dbe72a55f30de57737a4',
  'public/examples/preview/dialogue_lazy_weekend_preview.png': '596b3941becddcc0af7e3f97c1e8801e2596b255db6a0999d14c90ed8b78de3e',
  'public/examples/preview/dialogue_phone_reality_preview.png': '3f139c85d9a70435aa7e66b9b4435158e10c1f9ed924747ec153c345f2ab44bc',
  'public/examples/preview/dialogue_proper_quick_preview.png': '2f3c28d069f844b49c5b2a0ce01a8f38b17aee0c60e7972d3fff5f557c4a97a9',
  'public/examples/preview/dialogue_quick_question_preview.png': 'f511f76cc96af3b74b875c01b20abaf53558b62d7404c03523b1191a88c5bcb0',
  'public/examples/preview/discord_agreening_dog_preview.png': 'c3b23fe88a481c29d42a80e8263b524e89df737c3d5f447e34a490ca873c5071',
  'public/examples/preview/discord_excited_lfg_preview.png': '0176314cdd41d71b0b0d6f07a704b00270eda2242c89a8882bc9958491672439',
  'public/examples/preview/discord_surprised_cat_preview.png': '836621d8c2a2973336d19a1b39b1b37db2d157f6e6cb7269d826e7f7440ba7d1',
  'public/examples/preview/overlay_monday_mood_preview.png': 'b1a6cd2a5e565f8fc202c652d851c9d6e38e5fc41b176954682f8805147aef63',
}

describe('example provenance', () => {
  it('publishes only examples reviewed and approved by the site owner', () => {
    for (const example of exampleTemplates) {
      expect(example.provenance.publicationStatus).toBe('owner-approved')
      expect(example.provenance.rightsReviewBasis).toBe('owner-attested')
      expect(example.provenance.evidence).not.toBe('')
      expect(example.provenance.reviewedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    }
  })

  it('does not describe restored legacy assets as OpenAI-generated originals', () => {
    for (const example of exampleTemplates) {
      expect(example.provenance.source).toBe('SpeechMeme legacy asset reviewed by site owner')
      expect(example.provenance.licenseEvidence).toBe('retained by site owner')
    }
  })
})

describe('restored example search language', () => {
  it.each([
    ['discord_surprised_cat', 'Discord Surprised Cat', 'Perfect for shocked replies, WTF moments, and instant Discord reactions.'],
    ['discord_agreening_dog', 'Agreeing Dog', 'Use this for quick agreement, casual approval, and easy reaction replies.'],
    ['discord_excited_lfg', 'Excited LFG', 'Great for hype moments, game wins, launches, and celebratory group chat energy.'],
  ])('restores %s', (exampleId, title, microCopy) => {
    const example = getExampleTemplate(exampleId)

    expect(example?.title).toBe(title)
    expect(example?.micro_copy).toBe(microCopy)
    expect(example?.tags).toContain('Discord')
  })
})

describe('restored example files', () => {
  it.each(Object.entries(restoredAssetHashes))('matches the approved historical blob: %s', (path, hash) => {
    const actualHash = createHash('sha256').update(readFileSync(path)).digest('hex')
    expect(actualHash).toBe(hash)
  })

  it('does not republish unused misspelled duplicate files', () => {
    expect(existsSync('public/examples/editor/dialogue_propper_quick_bg.webp')).toBe(false)
    expect(existsSync('public/examples/editor/stickeer_monday_mood_bg.webp')).toBe(false)
  })

  it('uses exact case-sensitive filenames for every published asset path', () => {
    for (const example of exampleTemplates) {
      for (const webPath of [example.editor_img, example.preview_img]) {
        const filePath = `public${webPath}`
        expect(readdirSync(dirname(filePath))).toContain(basename(filePath))
      }
    }
  })
})
