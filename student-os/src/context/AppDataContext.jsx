import { useCallback, useEffect, useMemo, useReducer } from 'react'
import { useAuth } from '../hooks/useAuth.js'
import { studentOsService } from '../services/studentOsService.js'
import { AppDataContext } from './app-data-context.js'

const emptyWorkspace = { tasks: [], sessions: [], resources: [] }

const initialState = {
  workspace: emptyWorkspace,
  isLoadingData: false,
  error: '',
}

function workspaceReducer(state, action) {
  switch (action.type) {
    case 'load_started':
      return { ...state, isLoadingData: true, error: '' }
    case 'load_succeeded':
      return {
        workspace: action.payload,
        isLoadingData: false,
        error: '',
      }
    case 'load_failed':
      return {
        ...state,
        isLoadingData: false,
        error: action.payload,
      }
    case 'item_added': {
      const next = {
        ...state.workspace,
        [action.kind]: [action.payload, ...state.workspace[action.kind]],
      }
      if (action.kind === 'tasks') next.tasks = studentOsService.sortTasks(next.tasks)
      return { ...state, workspace: next }
    }
    case 'item_updated': {
      const next = {
        ...state.workspace,
        [action.kind]: state.workspace[action.kind].map((item) =>
          item.id === action.id ? action.payload : item,
        ),
      }
      if (action.kind === 'tasks') next.tasks = studentOsService.sortTasks(next.tasks)
      return { ...state, workspace: next }
    }
    case 'item_deleted':
      return {
        ...state,
        workspace: {
          ...state.workspace,
          [action.kind]: state.workspace[action.kind].filter((item) => item.id !== action.id),
        },
      }
    default:
      return state
  }
}

export function AppDataProvider({ children }) {
  const { user } = useAuth()
  const [state, dispatch] = useReducer(workspaceReducer, initialState)

  useEffect(() => {
    let active = true

    if (!user) {
      return () => {}
    }

    dispatch({ type: 'load_started' })
    studentOsService
      .loadWorkspace(user.id)
      .then((data) => {
        if (active) {
          dispatch({
            type: 'load_succeeded',
            payload: {
              tasks: studentOsService.sortTasks(data.tasks),
              sessions: data.sessions,
              resources: data.resources,
            },
          })
        }
      })
      .catch((err) => {
        if (active) dispatch({ type: 'load_failed', payload: err.message || 'Unable to load workspace' })
      })

    return () => {
      active = false
    }
  }, [user])

  const addItem = useCallback(
    async (kind, payload) => {
      const created = await studentOsService.createItem(kind, payload, user?.id)
      dispatch({ type: 'item_added', kind, payload: created })
      return created
    },
    [user],
  )

  const updateItem = useCallback(async (kind, id, payload) => {
    const updated = await studentOsService.updateItem(kind, id, payload)
    dispatch({ type: 'item_updated', kind, id, payload: updated })
    return updated
  }, [])

  const removeItem = useCallback(async (kind, id) => {
    await studentOsService.deleteItem(kind, id)
    dispatch({ type: 'item_deleted', kind, id })
  }, [])

  const value = useMemo(
    () => ({
      ...(user ? state.workspace : emptyWorkspace),
      isLoadingData: state.isLoadingData,
      error: state.error,
      addItem,
      updateItem,
      removeItem,
    }),
    [user, state, addItem, updateItem, removeItem],
  )

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>
}
