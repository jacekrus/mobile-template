import { readdirSync, readFileSync } from 'node:fs'
import test from 'node:test'
import assert from 'node:assert/strict'
const dir = 'src/i18n/locales/'
function signature(file) {
  return JSON.parse(readFileSync(dir + file, 'utf8'), (_, v) => {
    if (typeof v !== 'string') return v
    assert.ok(v.trim(), file + ' has empty text')
    return (v.match(/{{[^}]+}}/g) || []).sort()
  })
}
for (const file of readdirSync(dir).filter((f) => f.endsWith('.json')))
  test(file + ' has the English keys and placeholders', () =>
    assert.deepEqual(signature(file), signature('en.json')),
  )
