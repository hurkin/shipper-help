// Answers everything the app asks for, from data.mjs. A request it has no
// answer for gets an empty list and is listed at the end of the run.
import { tables, keys, views, makeSession } from './data.mjs'

const clone = (v) => structuredClone(v)
const same = (a, b) => String(a ?? '') === String(b ?? '')

export function makeMock(features) {
  const db = clone(tables)
  const session = makeSession(features)
  const unanswered = new Set()
  let nextId = 90000
  const keyOf = (t) => keys[t] || `${t}Id`

  function orm(method, table, id, params, body) {
    const rows = db[table]
    if (!rows) {
      unanswered.add(`${method} orm/${table}${id ? `/${id}` : ''}`)
      if (method === 'GET') return id ? null : []
    }
    const key = keyOf(table)
    if (method === 'GET' && (id === undefined || id === 'search')) {
      const asked = Object.entries(params).filter(([k]) => !/^(limit|orderby|page|pagesize|offset|active)$/i.test(k))
      const known = asked.filter(([k]) => rows.some((r) => k in r))
      if (asked.length && !known.length && rows.length) return []
      return clone(rows.filter((r) => known.every(([k, v]) => same(r[k], v))))
    }
    if (method === 'GET') return clone(rows.find((r) => same(r[key], id)) ?? null)
    if (method === 'POST') {
      const row = { [key]: nextId++, ...body }
      ;(db[table] ||= []).push(row)
      return clone(row)
    }
    if (method === 'PUT') {
      const row = rows?.find((r) => same(r[key], id))
      if (row) Object.assign(row, body)
      return clone(row ?? { [key]: id, ...body })
    }
    if (method === 'DELETE' && rows) db[table] = rows.filter((r) => !same(r[key], id))
    return {}
  }

  function answer(method, url, body) {
    const path = decodeURIComponent(url.pathname).replace(/^\/api\/?/, '/').replace(/^\/+/, '')
    const params = Object.fromEntries(url.searchParams)
    if (/(^|\/)session$/.test(path)) return session
    const m = /^orm\/([^/]+)(?:\/([^/]+))?$/.exec(path)
    if (m) return orm(method, m[1], m[2], params, body)
    for (const [pattern, reply] of views) {
      const hit = pattern.exec(path)
      if (hit) return clone(typeof reply === 'function' ? reply(hit, params, db, method, body) : reply)
    }
    unanswered.add(`${method} ${url.hostname} ${path}${url.search}`)
    return []
  }

  return { answer, session, unanswered }
}
