const USER_KEY = 'student-os-user'
const DB_KEY = 'student-os-db'

const seedState = {
  tasks: [
    {
      id: crypto.randomUUID(),
      title: 'Finish React context refactor',
      course: 'Building Web Applications',
      deadline: '2026-04-24',
      status: 'In Progress',
      priority: 'High',
      notes: 'Move dashboard state to shared context and protect the route.',
    },
    {
      id: crypto.randomUUID(),
      title: 'Prepare viva talking points',
      course: 'End-Term Project',
      deadline: '2026-04-26',
      status: 'Planned',
      priority: 'Medium',
      notes: 'Architecture, auth flow, backend design, and optimization decisions.',
    },
  ],
  sessions: [
    {
      id: crypto.randomUUID(),
      topic: 'React Router + Protected Routes',
      duration: 45,
      energy: 'Focused',
      date: '2026-04-20',
    },
    {
      id: crypto.randomUUID(),
      topic: 'Supabase auth setup',
      duration: 30,
      energy: 'Steady',
      date: '2026-04-19',
    },
  ],
  resources: [
    {
      id: crypto.randomUUID(),
      title: 'React Router docs',
      type: 'Reference',
      link: 'https://reactrouter.com',
      summary: 'Routing, nested routes, loaders, and protected patterns.',
    },
    {
      id: crypto.randomUUID(),
      title: 'Project viva checklist',
      type: 'Notes',
      link: '',
      summary: 'Explain auth, context architecture, CRUD flow, and data persistence.',
    },
  ],
}

function readJson(key, fallback) {
  try {
    const value = localStorage.getItem(key)
    return value ? JSON.parse(value) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export const storageService = {
  getUser() {
    return readJson(USER_KEY, null)
  },
  setUser(user) {
    writeJson(USER_KEY, user)
  },
  clearUser() {
    localStorage.removeItem(USER_KEY)
  },
  getWorkspace() {
    const db = readJson(DB_KEY, {})
    return {
      tasks: db.tasks ?? seedState.tasks,
      sessions: db.sessions ?? seedState.sessions,
      resources: db.resources ?? seedState.resources,
    }
  },
  setWorkspace(workspace) {
    writeJson(DB_KEY, workspace)
  },
}
