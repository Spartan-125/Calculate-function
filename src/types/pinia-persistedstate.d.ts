declare module 'pinia-plugin-persistedstate' {
  const piniaPluginPersistedstate: any
  export default piniaPluginPersistedstate
  export function createPersistedState(options?: any): any
}

declare module 'pinia' {
  export function defineStore<S>(id: string, setup: any): any
  export function createPinia(): any

  export interface DefineStoreOptionsBase<S, Store> {
    persist?: {
      key?: string
      storage?: Storage
      pick?: (keyof S)[]
      omit?: (keyof S)[]
    }
  }
}