/** Gestión de tickets: filtros, detalle, cambio de estado y comentarios. */
import { useCallback, useEffect, useState } from 'react'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import AbtService, {
    type Categoria,
    type Comentario,
    type Denuncia,
    type EstadoTicket,
} from '@/services/AbtService'
import Badge from './components/Badge'
import { useRol } from './components/useRol'

const ESTADOS: EstadoTicket[] = [
    'recibida',
    'derivada',
    'en_atencion',
    'resuelta',
    'rechazada',
]

const Denuncias = () => {
    const { tieneRol } = useRol()
    const [denuncias, setDenuncias] = useState<Denuncia[]>([])
    const [categoria, setCategoria] = useState<Categoria | ''>('')
    const [estado, setEstado] = useState<EstadoTicket | ''>('')
    const [seleccion, setSeleccion] = useState<Denuncia | null>(null)
    const [comentarios, setComentarios] = useState<Comentario[]>([])
    const [nuevoComentario, setNuevoComentario] = useState('')
    const [nuevoEstado, setNuevoEstado] = useState<EstadoTicket>('en_atencion')
    const [error, setError] = useState('')

    const cargar = useCallback(() => {
        AbtService.listarDenuncias({
            categoria: categoria || undefined,
            estado: estado || undefined,
        })
            .then(setDenuncias)
            .catch((e: Error) => setError(e.message))
    }, [categoria, estado])

    useEffect(cargar, [cargar])

    const abrirDetalle = async (d: Denuncia) => {
        setSeleccion(d)
        setComentarios(await AbtService.listarComentarios(d.ticket_id))
    }

    const cambiarEstado = async () => {
        if (!seleccion) return
        const actualizada = await AbtService.actualizarEstado(
            seleccion.ticket_id,
            nuevoEstado,
            nuevoComentario || undefined,
        )
        setSeleccion(actualizada)
        setNuevoComentario('')
        setComentarios(await AbtService.listarComentarios(actualizada.ticket_id))
        cargar()
    }

    const comentar = async () => {
        if (!seleccion || !nuevoComentario) return
        await AbtService.comentar(seleccion.ticket_id, nuevoComentario)
        setNuevoComentario('')
        setComentarios(await AbtService.listarComentarios(seleccion.ticket_id))
    }

    return (
        <>
            <div className="abt-encabezado">
                <h3> Denuncias</h3>
                <div className="abt-fila">
                    <select
                        className="abt-select"
                        style={{ width: 'auto' }}
                        value={categoria}
                        onChange={(e) =>
                            setCategoria(e.target.value as Categoria | '')
                        }
                    >
                        <option value="">Todas las categorías</option>
                        <option value="incendio">Incendio</option>
                        <option value="desmonte">Desmonte</option>
                        <option value="otro">Otro</option>
                    </select>
                    <select
                        className="abt-select"
                        style={{ width: 'auto' }}
                        value={estado}
                        onChange={(e) =>
                            setEstado(e.target.value as EstadoTicket | '')
                        }
                    >
                        <option value="">Todos los estados</option>
                        {ESTADOS.map((s) => (
                            <option key={s} value={s}>
                                {s.replace('_', ' ')}
                            </option>
                        ))}
                    </select>
                </div>
            </div>
            {error && <div className="abt-error">{error}</div>}

            <div className="abt-tarjeta">
                <div style={{ overflowX: 'auto' }}>
                    <table className="abt-tabla">
                        <thead>
                            <tr>
                                <th>Ticket</th>
                                <th>Categoría</th>
                                <th>Prioridad</th>
                                <th>Estado</th>
                                <th>Área protegida</th>
                                <th>FIRMS</th>
                                <th>Fecha</th>
                            </tr>
                        </thead>
                        <tbody>
                            {denuncias.map((d) => (
                                <tr
                                    key={d.ticket_id}
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => abrirDetalle(d)}
                                >
                                    <td className="abt-mono">{d.ticket_id}</td>
                                    <td>
                                        <Badge tipo={d.categoria} />
                                    </td>
                                    <td>
                                        <Badge tipo={d.prioridad} />
                                    </td>
                                    <td>
                                        <Badge tipo={d.estado} />
                                    </td>
                                    <td>
                                        {d.en_area_protegida
                                            ? `🌳 ${d.nombre_area_protegida}`
                                            : '—'}
                                    </td>
                                    <td>
                                        {d.firms_confirmado === null
                                            ? '—'
                                            : d.firms_confirmado
                                              ? '🛰️ ✅'
                                              : '🛰️ ⚠️'}
                                    </td>
                                    <td>{new Date(d.creado_en).toLocaleString()}</td>
                                </tr>
                            ))}
                            {denuncias.length === 0 && (
                                <tr>
                                    <td colSpan={7}>
                                        No hay denuncias con esos filtros.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {seleccion && (
                <div
                    className="abt-tarjeta abt-panel-resultado"
                    style={{ marginTop: '1rem' }}
                >
                    <div className="abt-encabezado">
                        <h4 className="abt-mono">{seleccion.ticket_id}</h4>
                        <Button size="sm" onClick={() => setSeleccion(null)}>
                            Cerrar
                        </Button>
                    </div>
                    <p>{seleccion.descripcion}</p>
                    <p style={{ opacity: 0.7 }}>
                        {seleccion.resumen_ia} · GPS {seleccion.latitud},{' '}
                        {seleccion.longitud} · canal {seleccion.canal}
                    </p>
                    {seleccion.firms_detalle && <p>🛰️ {seleccion.firms_detalle}</p>}

                    {tieneRol('admin', 'operador', 'institucion') && (
                        <div className="abt-fila" style={{ margin: '1rem 0' }}>
                            <select
                                className="abt-select"
                                style={{ width: 'auto' }}
                                value={nuevoEstado}
                                onChange={(e) =>
                                    setNuevoEstado(e.target.value as EstadoTicket)
                                }
                            >
                                {ESTADOS.map((s) => (
                                    <option key={s} value={s}>
                                        {s.replace('_', ' ')}
                                    </option>
                                ))}
                            </select>
                            <Button variant="solid" size="sm" onClick={cambiarEstado}>
                                Actualizar estado
                            </Button>
                        </div>
                    )}

                    <h5>💬 Seguimiento</h5>
                    {comentarios.map((c) => (
                        <p key={c.id}>
                            <strong>{c.autor}</strong>{' '}
                            <span style={{ opacity: 0.6, fontSize: '.8rem' }}>
                                {new Date(c.creado_en).toLocaleString()}
                            </span>
                            <br />
                            {c.contenido}
                        </p>
                    ))}
                    {tieneRol('admin', 'operador', 'institucion') && (
                        <div className="abt-fila">
                            <div style={{ flex: 1 }}>
                                <Input
                                    placeholder="Añadir comentario de atención..."
                                    value={nuevoComentario}
                                    onChange={(e) =>
                                        setNuevoComentario(e.target.value)
                                    }
                                />
                            </div>
                            <Button size="sm" onClick={comentar}>
                                Comentar
                            </Button>
                        </div>
                    )}
                </div>
            )}
        </>
    )
}

export default Denuncias
