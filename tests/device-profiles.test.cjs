const test = require('node:test')
const assert = require('node:assert/strict')
const { profiles, deferred } = require('../scripts/device-profiles.cjs')
const { cases, buildCase } = require('../scripts/preview.cjs')

test('device candidates are unique and XRing variants cannot silently reuse BES profiles', () => {
  const ids = Object.values(profiles).flatMap(profile => profile.devices)
  assert.equal(new Set(ids).size, ids.length)
  assert.equal(ids.length, 14)
  for (const id of ['xmws4xring', 'xmrw5xring']) {
    assert.ok(deferred[id])
    assert.ok(!ids.includes(id))
  }
})

test('all six screen profiles preserve real edge behavior and shape geometry', () => {
  for (const [id, profile] of Object.entries(profiles)) {
    const prefix = id === 'bandpro' ? '' : `${id}-`
    for (const page of ['index', 'tempo', 'rhythm', 'appearance']) {
      for (const locale of ['zh', 'en']) {
        const result = buildCase(`${prefix}${page}-${locale}`)
        assert.equal(result.display.profileId, id)
        assert.equal(result.viewport.height, Math.round(336 * profile.height / profile.width))
        assert.equal(!!result.viewport.circle, profile.shape === 'circle')
        assert.equal(!!result.viewport.pill, profile.shape === 'pill-shaped')
      }
    }
    for (const edge of ['welcome-en', 'welcome-zh', 'rhythm-six-zh', 'dark-zh', 'running-six-en', 'loading-zh', 'save-error-en', 'clamp-low-zh', 'clamp-high-en']) {
      assert.ok(cases.some(item => item.id === `${prefix}${edge}`), `${id}: ${edge}`)
      assert.equal(buildCase(`${prefix}${edge}`).result.status, 'pending')
    }
  }
})
