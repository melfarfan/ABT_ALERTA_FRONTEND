/** Gestión de usuarios y roles (ADMIN). */
import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import AbtService, { type Rol, type Usuario } from '@/services/AbtService'
import { useRol } from './components/useRol'

const ROLES: Rol[] = ['admin', 'operador', 'institucion', 'auditor']

const FORM_INICIAL = {
    username: '',
    email: '',
    password: '',
    nombre_completo: '',
    rol: 'operador' as Rol,
    telefono: '',
    institucion: '',
}

const Usuarios = () => {
    const { tieneRol } = useRol()
    const [usuarios, setUsuarios] = useState<Usuario[]>([])
    const [form, setForm] = useState(FORM_INICIAL)
    const [mensaje, setMensaje] = useState('')
    const [error, setError] = useState('')

    const cargar = () => {
        AbtService.listarUsuarios()
            .then(setUsuarios)
            .catch((e: Error) => setError(e.message))
    }
    useEffect(cargar, [])

    const set =
        (campo: keyof typeof FORM_INICIAL) =>
        (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
            setForm({ ...form, [campo]: e.target.value })

    const crear = async (e: FormEvent) => {
        e.preventDefault()
        setError('')
        setMensaje('')
        try {
            const u = await AbtService.crearUsuario({
                ...form,
                telefono: form.telefono || undefined,
                institucion: form.institucion || undefined,
            })
            setMensaje(`Usuario '${u.username}' creado con rol ${u.rol}`)
            setForm(FORM_INICIAL)
            cargar()
        } catch (err) {
            setError(err instanceof Error ? err.message : String(err))
        }
    }

    const alternarActivo = async (u: Usuario) => {
        await AbtService.actualizarUsuario(u.id, { activo: !u.activo })
        cargar()
    }

    return (
        <>
            <div className="abt-encabezado">
                <h3>👥 Usuarios y permisos</h3>
            </div>

            {tieneRol('admin') && (
                <div className="abt-tarjeta" style={{ marginBottom: '1.25rem' }}>
                    <h4>Nuevo usuario</h4>
                    <form className="abt-form-grid" onSubmit={crear}>
                        <div>
                            <label className="abt-label">Username</label>
                            <Input
                                required
                                value={form.username}
                                minLength={3}
                                onChange={set('username')}
                            />
                        </div>
                        <div>
                            <label className="abt-label">Email</label>
                            <Input
                                required
                                type="email"
                                value={form.email}
                                onChange={set('email')}
                            />
                        </div>
                        <div>
                            <label className="abt-label">Contraseña</label>
                            <Input
                                required
                                type="password"
                                value={form.password}
                                minLength={8}
                                onChange={set('password')}
                            />
                        </div>
                        <div>
                            <label className="abt-label">Nombre completo</label>
                            <Input
                                required
                                value={form.nombre_completo}
                                onChange={set('nombre_completo')}
                            />
                        </div>
                        <div>
                            <label className="abt-label">Rol</label>
                            <select
                                className="abt-select"
                                value={form.rol}
                                onChange={set('rol')}
                            >
                                {ROLES.map((r) => (
                                    <option key={r} value={r}>
                                        {r}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="abt-label">
                                Teléfono (líneas 800 / institución)
                            </label>
                            <Input
                                value={form.telefono}
                                placeholder="+591..."
                                onChange={set('telefono')}
                            />
                        </div>
                        <div className="full">
                            <label className="abt-label">
                                Institución (para rol institución)
                            </label>
                            <Input
                                value={form.institucion}
                                placeholder="Ej: COEM — 800-12-5700"
                                onChange={set('institucion')}
                            />
                        </div>
                        <div className="full abt-fila">
                            <Button variant="solid" type="submit">
                                Crear usuario
                            </Button>
                            {mensaje && <span className="abt-exito">{mensaje}</span>}
                            {error && <span className="abt-error">{error}</span>}
                        </div>
                    </form>
                </div>
            )}

            <div className="abt-tarjeta">
                <div style={{ overflowX: 'auto' }}>
                    <table className="abt-tabla">
                        <thead>
                            <tr>
                                <th>Usuario</th>
                                <th>Nombre</th>
                                <th>Rol</th>
                                <th>Institución</th>
                                <th>Estado</th>
                                {tieneRol('admin') && <th></th>}
                            </tr>
                        </thead>
                        <tbody>
                            {usuarios.map((u) => (
                                <tr key={u.id}>
                                    <td className="abt-mono">{u.username}</td>
                                    <td>{u.nombre_completo}</td>
                                    <td>
                                        <span className="abt-badge ok">{u.rol}</span>
                                    </td>
                                    <td>{u.institucion ?? '—'}</td>
                                    <td>
                                        <span
                                            className={`abt-badge ${u.activo ? 'ok' : 'fallo'}`}
                                        >
                                            {u.activo ? 'activo' : 'inactivo'}
                                        </span>
                                    </td>
                                    {tieneRol('admin') && (
                                        <td>
                                            <Button
                                                size="sm"
                                                onClick={() => alternarActivo(u)}
                                            >
                                                {u.activo ? 'Desactivar' : 'Activar'}
                                            </Button>
                                        </td>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}

export default Usuarios
