// Invoke with a Playwright Page; no browser dependency is installed by this script.
(async function verifyPreview(page, baseURL = 'http://127.0.0.1:4176') {
  const response = await page.request.get(`${baseURL}/catalog.json`)
  if (!response.ok()) throw new Error('Preview catalog unavailable')
  const catalog = await response.json()
  const results = []
  for (const { id } of catalog) {
    await page.goto(`${baseURL}/?case=${encodeURIComponent(id)}`)
    await page.waitForFunction(() => window.__previewResult?.status && window.__previewResult.status !== 'pending')
    const result = await page.evaluate(() => {
      const result = window.__previewResult
      const device = document.getElementById('device')
      const shape = device.dataset.circle === 'true' ? 'circle' : device.dataset.pill === 'true' ? 'pill' : 'rect'
      const radius = device.clientWidth / 2
      const height = device.clientHeight
      const outside = (x, y) => {
        if (shape === 'rect') return false
        const cy = shape === 'circle' ? radius : y < radius ? radius : y > height - radius ? height - radius : y
        return (x - radius) ** 2 + (y - cy) ** 2 > (radius + 1) ** 2
      }
      const clipped = (result.rendered?.elements || []).filter(element =>
        (element.text?.trim() || ['input', 'img'].includes(element.tag)) &&
        [[element.x, element.y], [element.x + element.width, element.y], [element.x, element.y + element.height], [element.x + element.width, element.y + element.height]].some(([x, y]) => outside(x, y)))
      return { status: result.status, overflow: result.rendered?.overflow || [], clipped, diagnostics: result.diagnostics }
    })
    results.push({ id, ...result })
  }
  return { count: results.length, failures: results.filter(result => result.status !== 'ready' || result.overflow.length || result.clipped.length) }
})
