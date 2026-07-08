/** Módulo de auditoría (ADMIN/AUDITOR). */
import { useEffect, useState } from 'react'
import Input from '@/components/ui/Input'
import AbtService, { type RegistroAuditoria } from '@/services/AbtService'

const Auditoria = () => {
    const [registros, setRegistros] = useState<RegistroAuditoria[]>([])
    const [filtroUsuario, setFiltroUsuario] = useState('')
    const [error, setError] = useState('')

    useEffect(() => {
        AbtService.listarAuditoria(filtroUsuario || undefined)
            .then(setRegistros)
            .catch((e: Error) => setError(e.message))
    }, [filtroUsuario])

    return (
        <>
            <div className="abt-encabezado">
                <h3>🕵️ Auditoría</h3>
                <div style={{ width: 260 }}>
                    <Input
                        placeholder="Filtrar por usuario..."
                        value={filtroUsuario}
                        onChange={(e) => setFiltroUsuario(e.target.value)}
                    />
                </div>
            </div>
            {error && <div className="abt-error">{error}</div>}

            <div className="abt-tarjeta">
                <div style={{ overflowX: 'auto' }}>
                    <table className="abt-tabla">
                        <thead>
                            <tr>
                                <th>Fecha</th>
                                <th>Usuario</th>
                                <th>Acción</th>
                                <th>Recurso</th>
                                <th>Detalle</th>
                                <th>IP</th>
                            </tr>
                        </thead>
                        <tbody>
                            {registros.map((r) => (
                                <tr key={r.id}>
                                    <td>{new Date(r.creado_en).toLocaleString()}</td>
                                    <td className="abt-mono">{r.usuario}</td>
                                    <td>
                                        <span className="abt-badge ok">{r.accion}</span>
                                    </td>
                                    <td className="abt-mono">{r.recurso}</td>
                                    <td>{r.detalle ?? '—'}</td>
                                    <td className="abt-mono">{r.ip ?? '—'}</td>
                                </tr>
                            ))}
                            {registros.length === 0 && (
                                <tr>
                                    <td colSpan={6}>Sin registros de auditoría.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}

export default Auditoria
