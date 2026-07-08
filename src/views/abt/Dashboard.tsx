/** Panel nacional: métricas, mapa de Bolivia y últimas derivaciones. */
import { useEffect, useState } from 'react'
import AbtService, {
    type Denuncia,
    type Derivacion,
    type Estadisticas,
} from '@/services/AbtService'
import Badge from './components/Badge'
import MapaDenuncias from './components/MapaDenuncias'
import StatCard from './components/StatCard'

const ESTADOS_ACTIVOS = new Set(['recibida', 'derivada', 'en_atencion'])

const Dashboard = () => {
    const [stats, setStats] = useState<Estadisticas | null>(null)
    const [denuncias, setDenuncias] = useState<Denuncia[]>([])
    const [derivaciones, setDerivaciones] = useState<Derivacion[]>([])
    const [error, setError] = useState('')

    useEffect(() => {
        Promise.all([
            AbtService.estadisticas(),
            AbtService.listarDenuncias(),
            AbtService.listarDerivaciones(),
        ])
            .then(([e, d, dv]) => {
                setStats(e)
                setDenuncias(d)
                setDerivaciones(dv.slice(0, 8))
            })
            .catch((err: Error) => setError(err.message))
    }, [])

    const activas = denuncias.filter((d) => ESTADOS_ACTIVOS.has(d.estado))

    return (
        <>
            <div className="abt-encabezado">
                <h3>Panel Nacional de Denuncias</h3>
            </div>
            {error && <div className="abt-error">{error}</div>}

            <div className="abt-grid-stats">
                <StatCard etiqueta="Total denuncias" valor={stats?.total ?? '—'} />
                <StatCard
                    etiqueta="Incendios"
                    valor={stats?.por_categoria.incendio ?? 0}
                    color="rojo"
                />
                <StatCard
                    etiqueta="Desmontes"
                    valor={stats?.por_categoria.desmonte ?? 0}
                    color="marron"
                />
                <StatCard etiqueta="Activas" valor={activas.length} color="amarillo" />
                <StatCard
                    etiqueta="Resueltas"
                    valor={stats?.por_estado.resuelta ?? 0}
                />
            </div>

            <div className="abt-tarjeta" style={{ marginBottom: '1.25rem' }}>
                <h4>🗺️ Mapa de Bolivia — denuncias activas</h4>
                <MapaDenuncias denuncias={activas} />
                <div className="abt-leyenda">
                    <span className="l-incendio">Incendio</span>
                    <span className="l-desmonte">Desmonte</span>
                    <span className="l-otro">Otro</span>
                    <span>· El tamaño del punto indica la prioridad</span>
                </div>
            </div>

            <div className="abt-tarjeta">
                <h4>📤 Últimas derivaciones por Telegram</h4>
                <div style={{ overflowX: 'auto' }}>
                    <table className="abt-tabla">
                        <thead>
                            <tr>
                                <th>Ticket</th>
                                <th>Categoría</th>
                                <th>Destino</th>
                                <th>Modo</th>
                                <th>Estado</th>
                                <th>Fecha</th>
                            </tr>
                        </thead>
                        <tbody>
                            {derivaciones.map((d) => (
                                <tr key={d.id}>
                                    <td className="abt-mono">{d.ticket_id}</td>
                                    <td>
                                        <Badge tipo={d.categoria} />
                                    </td>
                                    <td className="abt-mono">{d.telefono_destino}</td>
                                    <td>{d.modo_envio}</td>
                                    <td>
                                        <Badge tipo={d.exitoso ? 'ok' : 'fallo'} />
                                    </td>
                                    <td>{new Date(d.creado_en).toLocaleString()}</td>
                                </tr>
                            ))}
                            {derivaciones.length === 0 && (
                                <tr>
                                    <td colSpan={6}>
                                        Sin derivaciones registradas todavía.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}

export default Dashboard
