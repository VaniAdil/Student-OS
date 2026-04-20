import { storageService } from './storageService.js'
import { hasSupabaseEnv, supabase } from './supabaseClient.js'

const TABLES = {
  tasks: 'tasks',
  sessions: 'study_sessions',
  resources: 'resources',
}

function sortByDate(items, key) {
  return [...items].sort((a, b) => String(a[key] || '').localeCompare(String(b[key] || '')))
}

async function fetchTable(table, userId) {
  const { data, error } = await supabase.from(TABLES[table]).select('*').eq('user_id', userId).order('created_at', { ascending: false })
  if (error) throw error
  return data
}

async function insertTable(table, payload) {
  const { data, error } = await supabase.from(TABLES[table]).insert(payload).select().single()
  if (error) throw error
  return data
}

async function updateTable(table, id, payload) {
  const { data, error } = await supabase.from(TABLES[table]).update(payload).eq('id', id).select().single()
  if (error) throw error
  return data
}

async function deleteTable(table, id) {
  const { error } = await supabase.from(TABLES[table]).delete().eq('id', id)
  if (error) throw error
}

export const studentOsService = {
  async loadWorkspace(userId) {
    if (!hasSupabaseEnv) {
      return storageService.getWorkspace()
    }

    const [tasks, sessions, resources] = await Promise.all([
      fetchTable('tasks', userId),
      fetchTable('sessions', userId),
      fetchTable('resources', userId),
    ])
    return { tasks, sessions, resources }
  },

  async createItem(kind, input, userId) {
    if (!hasSupabaseEnv) {
      const current = storageService.getWorkspace()
      const nextItem = { id: crypto.randomUUID(), ...input }
      const next = { ...current, [kind]: [nextItem, ...current[kind]] }
      storageService.setWorkspace(next)
      return nextItem
    }

    return insertTable(kind, { ...input, user_id: userId })
  },

  async updateItem(kind, id, input) {
    if (!hasSupabaseEnv) {
      const current = storageService.getWorkspace()
      const next = {
        ...current,
        [kind]: current[kind].map((item) => (item.id === id ? { ...item, ...input } : item)),
      }
      storageService.setWorkspace(next)
      return next[kind].find((item) => item.id === id)
    }

    return updateTable(kind, id, input)
  },

  async deleteItem(kind, id) {
    if (!hasSupabaseEnv) {
      const current = storageService.getWorkspace()
      const next = {
        ...current,
        [kind]: current[kind].filter((item) => item.id !== id),
      }
      storageService.setWorkspace(next)
      return
    }

    await deleteTable(kind, id)
  },

  sortTasks(tasks) {
    return sortByDate(tasks, 'deadline')
  },
}
