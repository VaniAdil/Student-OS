import { useContext } from 'react'
import { AppDataContext } from '../context/app-data-context.js'

export function useAppData() {
  return useContext(AppDataContext)
}
