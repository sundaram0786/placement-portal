import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { SessionUser } from '../types/user'

interface AuthState {
  user: SessionUser | null
}

// Demo only: no tokens are stored. Real auth is decided with the backend.
const authSlice = createSlice({
  name: 'auth',
  initialState: { user: null } as AuthState,
  reducers: {
    signedIn: (state, action: PayloadAction<SessionUser>) => {
      state.user = action.payload
    },
    signedOut: (state) => {
      state.user = null
    },
  },
})

interface UiState {
  mode: 'light' | 'dark'
}

const uiSlice = createSlice({
  name: 'ui',
  initialState: { mode: 'light' } as UiState,
  reducers: {
    toggleMode: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light'
    },
  },
})

export const { signedIn, signedOut } = authSlice.actions
export const { toggleMode } = uiSlice.actions
export const authReducer = authSlice.reducer
export const uiReducer = uiSlice.reducer
