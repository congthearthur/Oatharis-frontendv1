/**
 * Unified data store.
 * When a Supabase user session exists, reads/writes go to the DB.
 * Without a session, falls back to localStorage so unauthenticated
 * users can still try the app, and data migrates on first sign-in.
 */

import { supabase } from './supabase'

// ─── Types ────────────────────────────────────────────────────────────────────

export type UserProfile = {
  name: string
  email: string
  company: string
  plan: string
}

export type StoredChat = {
  id: string
  title: string
  date: string
  messageCount: number
  starred?: boolean
}

export type StoredDocument = {
  id: string
  title: string
  type: string
  date: string
  status: 'Draft' | 'Completed'
  content?: string
}

// ─── Local helpers (fallback) ─────────────────────────────────────────────────

const PROFILE_KEY = 'lex_profile'
const CHATS_KEY = 'lex_chats'
const DOCS_KEY = 'lex_documents'

function lsRead<T>(key: string, fallback: T): T {
  try { const r = localStorage.getItem(key); return r ? JSON.parse(r) : fallback } catch { return fallback }
}
function lsWrite<T>(key: string, v: T) {
  try { localStorage.setItem(key, JSON.stringify(v)) } catch {}
}

// ─── Auth helper ──────────────────────────────────────────────────────────────

async function userId(): Promise<string | null> {
  const { data: { user } } = await supabase.auth.getUser()
  return user?.id ?? null
}

// ─── Profile ──────────────────────────────────────────────────────────────────

export function getProfile(): UserProfile {
  return lsRead<UserProfile>(PROFILE_KEY, { name: '', email: '', company: '', plan: 'Free' })
}

export async function fetchProfile(): Promise<UserProfile> {
  const uid = await userId()
  if (!uid) return getProfile()

  const { data } = await supabase
    .from('profiles')
    .select('name, company, plan')
    .eq('id', uid)
    .single()

  const { data: { user } } = await supabase.auth.getUser()
  const profile: UserProfile = {
    name: data?.name ?? user?.user_metadata?.name ?? '',
    email: user?.email ?? '',
    company: data?.company ?? '',
    plan: data?.plan ?? 'Free',
  }
  lsWrite(PROFILE_KEY, profile)
  return profile
}

export async function saveProfile(profile: Partial<UserProfile>): Promise<void> {
  lsWrite(PROFILE_KEY, { ...getProfile(), ...profile })
  const uid = await userId()
  if (!uid) return
  await supabase.from('profiles').upsert({
    id: uid,
    name: profile.name,
    company: profile.company,
    plan: profile.plan,
    updated_at: new Date().toISOString(),
  })
}

// ─── Chats ────────────────────────────────────────────────────────────────────

export function getChats(): StoredChat[] {
  return lsRead<StoredChat[]>(CHATS_KEY, [])
}

export async function fetchChats(): Promise<StoredChat[]> {
  const uid = await userId()
  if (!uid) return getChats()

  const { data } = await supabase
    .from('chats')
    .select('id, title, created_at, message_count, starred')
    .eq('user_id', uid)
    .order('created_at', { ascending: false })

  if (!data) return getChats()
  const chats: StoredChat[] = data.map(r => ({
    id: r.id,
    title: r.title,
    date: r.created_at,
    messageCount: r.message_count,
    starred: r.starred,
  }))
  lsWrite(CHATS_KEY, chats)
  return chats
}

export async function saveChat(chat: StoredChat): Promise<void> {
  const existing = lsRead<StoredChat[]>(CHATS_KEY, [])
  const idx = existing.findIndex(c => c.id === chat.id)
  if (idx >= 0) existing[idx] = chat; else existing.unshift(chat)
  lsWrite(CHATS_KEY, existing)

  const uid = await userId()
  if (!uid) return
  await supabase.from('chats').upsert({
    id: chat.id,
    user_id: uid,
    title: chat.title,
    message_count: chat.messageCount,
    starred: chat.starred ?? false,
    created_at: chat.date,
  })
}

export async function deleteChat(id: string): Promise<void> {
  lsWrite(CHATS_KEY, lsRead<StoredChat[]>(CHATS_KEY, []).filter(c => c.id !== id))
  const uid = await userId()
  if (!uid) return
  await supabase.from('chats').delete().eq('id', id).eq('user_id', uid)
}

// ─── Documents ────────────────────────────────────────────────────────────────

export function getDocuments(): StoredDocument[] {
  return lsRead<StoredDocument[]>(DOCS_KEY, [])
}

export async function fetchDocuments(): Promise<StoredDocument[]> {
  const uid = await userId()
  if (!uid) return getDocuments()

  const { data } = await supabase
    .from('documents')
    .select('id, title, type, status, content, created_at')
    .eq('user_id', uid)
    .order('created_at', { ascending: false })

  if (!data) return getDocuments()
  const docs: StoredDocument[] = data.map(r => ({
    id: r.id,
    title: r.title,
    type: r.type,
    date: r.created_at,
    status: r.status,
    content: r.content,
  }))
  lsWrite(DOCS_KEY, docs)
  return docs
}

export async function saveDocument(doc: StoredDocument): Promise<void> {
  const existing = lsRead<StoredDocument[]>(DOCS_KEY, [])
  const idx = existing.findIndex(d => d.id === doc.id)
  if (idx >= 0) existing[idx] = doc; else existing.unshift(doc)
  lsWrite(DOCS_KEY, existing)

  const uid = await userId()
  if (!uid) return
  await supabase.from('documents').upsert({
    id: doc.id,
    user_id: uid,
    title: doc.title,
    type: doc.type,
    status: doc.status,
    content: doc.content ?? null,
    created_at: doc.date,
  })
}

export async function deleteDocument(id: string): Promise<void> {
  lsWrite(DOCS_KEY, lsRead<StoredDocument[]>(DOCS_KEY, []).filter(d => d.id !== id))
  const uid = await userId()
  if (!uid) return
  await supabase.from('documents').delete().eq('id', id).eq('user_id', uid)
}
