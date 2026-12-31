import { useSyncExternalStore } from 'react'

const KEY = 'discord_user_id'
const listeners = new Set()

const subscribe = (listener) => {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

const getUserId = () => localStorage.getItem(KEY)

// Saves the ID and re-renders everything using useUserId, so data reloads on sign in
const saveUserId = (id) => {
  localStorage.setItem(KEY, id)
  listeners.forEach(listener => listener())
}

const useUserId = () => useSyncExternalStore(subscribe, getUserId)

// Without an ID the API returns anonymised data
const withUserId = (path, userId) =>
  userId ? `${path}?user_id=${encodeURIComponent(userId)}` : path

export { saveUserId, useUserId, withUserId }
