import { neon } from '@neondatabase/serverless'
import { drizzle } from 'drizzle-orm/neon-http'
import * as schema from '@/db/schema'

export function hasDatabase() {
  return Boolean(process.env.DATABASE_URL?.trim())
}

export function getDb(signal?: AbortSignal) {
  const url = process.env.DATABASE_URL?.trim()
  if (!url) {
    throw new Error('DATABASE_URL is not configured')
  }
  const sql = neon(url, signal ? { fetchOptions: { signal, cache: 'no-store' } } : {})
  return drizzle(sql, { schema })
}

