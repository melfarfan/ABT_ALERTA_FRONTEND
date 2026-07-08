/** Historial de derivaciones: a qué número de Telegram se envió cada denuncia. */
import { useEffect, useState } from 'react'
import Button from '@/components/ui/Button'
import AbtService, { type Derivacion } from '@/services/AbtService'
import Badge from './components/Badge'

const Derivaciones = () => {
    const [derivaciones, setDerivaciones] = useState<Derivacion[]>([])
    const [detalle, setDetalle] = useState<Derivacion | null>(null)
    const [error, setError] = useState('')

    useEffect(() => {
        AbtService.listarDerivaciones()
            .then(setDerivaciones)
            .catch((e: Error) => setError(e.message))
    }, [])

    return (
        <>
            <div className="abt-encabezado">
                <h3>📤 Derivaciones a Telegram</h3>
            </div>
            {error && <div className="abt-error">{error}</div>}

            <div className="abt-tarjeta">
                <div style={{ overflowX: 'auto' }}>
                    <table className="abt-tabla">
                        <thead>
                            <tr>
                                <th>Ticket</th>
                                <th>Categoría</th>
                                <th>Número destino</th>
                                <th>Modo de envío</th>
                                <th>Entregado</th>
                                <th>Fecha</th>
                            </tr>
                        </thead>
                        <tbody>
                            {derivaciones.map((d) => (
                                <tr
                                    key={d.id}
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => setDetalle(d)}
                                >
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
                                        Aún no hay derivaciones registradas.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {detalle && (
                <div
                    className="abt-tarjeta abt-panel-resultado"
                    style={{ marginTop: '1rem' }}
                >
                    <div className="abt-encabezado">
                        <h4>Mensaje enviado — {detalle.ticket_id}</h4>
                        <Button size="sm" onClick={() => setDetalle(null)}>
                            Cerrar
                        </Button>
                    </div>
                    <pre className="abt-pre abt-mono">{detalle.mensaje}</pre>
                </div>
            )}
        </>
    )
}

export default Derivaciones
