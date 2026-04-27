import { reactive } from 'vue'

export const appState = reactive({
  user: null,
  cartCount: 0,
})

export function useAppStore() {
  return {
    state: appState,
    setUser(user: any) {
      appState.user = user
    },
    setCartCount(n: number) {
      appState.cartCount = n
    }
  }
}
