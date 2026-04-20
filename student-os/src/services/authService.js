import { storageService } from './storageService.js'
import { hasSupabaseEnv, supabase } from './supabaseClient.js'

function mapSupabaseUser(user) {
  if (!user) return null
  return {
    id: user.id,
    email: user.email,
    fullName: user.user_metadata?.full_name || user.email?.split('@')[0] || 'Student',
    provider: 'supabase',
  }
}

export const authService = {
  async getSession() {
    if (!hasSupabaseEnv) {
      return storageService.getUser()
    }

    const { data } = await supabase.auth.getSession()
    return mapSupabaseUser(data.session?.user)
  },

  async signUp({ fullName, email, password }) {
    if (!hasSupabaseEnv) {
      const user = { id: crypto.randomUUID(), fullName, email, provider: 'demo' }
      storageService.setUser(user)
      return user
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName } },
    })
    if (error) throw error
    return mapSupabaseUser(data.user)
  },

  async signIn({ email, password }) {
    if (!hasSupabaseEnv) {
      const existing = storageService.getUser()
      const user = existing?.email === email
        ? existing
        : { id: crypto.randomUUID(), fullName: email.split('@')[0], email, provider: 'demo' }
      storageService.setUser(user)
      return user
    }

    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    return mapSupabaseUser(data.user)
  },

  async signOut() {
    if (!hasSupabaseEnv) {
      storageService.clearUser()
      return
    }
    const { error } = await supabase.auth.signOut()
    if (error) throw error
  },
}
