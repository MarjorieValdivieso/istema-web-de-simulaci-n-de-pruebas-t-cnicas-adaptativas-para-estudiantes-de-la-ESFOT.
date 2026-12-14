import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const storeAuth = create(
    persist(
        (set) => ({
            token: null,
            roll: null,
            setToken: (token) => set({ token }),
            setRoll: (roll) => set({ roll }),
            clearToken: () => set({ token: null, roll: null })
        }),
        { name: 'auth-token' }
    )
)

export default storeAuth
