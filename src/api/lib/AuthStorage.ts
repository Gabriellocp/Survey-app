class AuthStorage {
  private static Singleton: AuthStorage;
  private values: Record<string, string> = {};
  private listeners: ((value: Record<string, string>) => void)[] = [];
  private constructor() { }
  static getInstance() {
    if (!AuthStorage.Singleton) {
      AuthStorage.Singleton = new AuthStorage();
    }
    return AuthStorage.Singleton;
  }
  sync() {
    this.values = {
      accessToken: localStorage.getItem('accessToken') || '',
      refreshToken: localStorage.getItem('refreshToken') || '',
    }
    window.addEventListener('storage', (event) => {
      if (!event.key) return;

      const key = event.key;
      if (event.newValue) {
        this.values[key] = event.newValue;
      } else {
        delete this.values[key];
      }
    });

    this.notify();
  }
  get(key?: string) {
    if (key) {
      return this.values[key] ?? '';
    }
    return this.values;
  }

  set(items: [string, string][]) {
    items.forEach(([key, value]) => {
      this.values[key] = value;
      localStorage.setItem(key, value)
    })
    this.notify();
  }

  clear() {
    const keys = Object.keys(this.values);
    this.values = {};
    this.notify();
    keys.forEach(k => localStorage.removeItem(k));
  }
  subscribe(listener: (value: Record<string, string>) => void) {
    this.listeners.push(listener);
  }
  unsubscribe(listener: (value: Record<string, string>) => void) {
    this.listeners = this.listeners.filter(x => x !== listener);
  }
  private notify() {
    this.listeners.forEach(listener => {
      listener(this.values);
    })
  }
}

export const authStorage = AuthStorage.getInstance();

if (typeof window !== 'undefined') {
  authStorage.sync();
}