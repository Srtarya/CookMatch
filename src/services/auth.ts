/**
 * Autenticación.
 *
 * v1 (prototipo en código): login SIMULADO. No pide credenciales ni guarda
 * contraseñas; solo recuerda en localStorage si entraste como «María» o
 * como invitada, para que favoritas e historial tengan dueño.
 *
 * v2: OAuth real con Google (Google Identity Services) y sesión en el
 * backend Django. La interfaz de este módulo (signInWithGoogle, signInAsGuest,
 * signOut, currentUser) está pensada para no cambiar las vistas al dar el salto.
 */
export interface User {
  name: string
  guest: boolean
}

const KEY = 'cookmatch:user'

export function currentUser(): User | null {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as User) : null
  } catch {
    return null
  }
}

export function signInWithGoogle(): Promise<User> {
  // Simulado: en v2 aquí irá el flujo OAuth de Google.
  return new Promise((resolve) => {
    setTimeout(() => {
      const user: User = { name: 'María', guest: false }
      localStorage.setItem(KEY, JSON.stringify(user))
      resolve(user)
    }, 700)
  })
}

export function signInAsGuest(): User {
  const user: User = { name: 'Invitada', guest: true }
  localStorage.setItem(KEY, JSON.stringify(user))
  return user
}

export function signOut(): void {
  localStorage.removeItem(KEY)
}
