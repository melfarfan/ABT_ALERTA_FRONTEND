import { useAuth } from '@/auth'
import type { Rol } from '@/services/AbtService'

/** Helper de permisos sobre la sesión de Ecme (user.authority = [rol]). */
export function useRol() {
    const { user } = useAuth()

    const tieneRol = (...roles: Rol[]) =>
        roles.some((rol) => user.authority?.includes(rol))

    return { tieneRol, username: user.userName ?? '' }
}
