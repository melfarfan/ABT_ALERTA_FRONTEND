/** Formulario de denuncia: ejecuta el pipeline multi-agente y muestra
 *  la derivación REAL por Telegram (destino, FIRMS, evidencia). */
import { useState, type FormEvent } from 'react'
import { MapContainer, Marker, TileLayer, useMapEvents } from 'react-leaflet'
import L from 'leaflet'
import Button from '@/components/ui/Button'
import Input from '@/components/ui/Input'
import AbtService, { type ResultadoPipeline } from '@/services/AbtService'
import Badge from './components/Badge'

const CENTRO: [number, number] = [-16.5, -64.5]

const icono = L.divIcon({
    html: '📍',
    className: '',
    iconSize: [28, 28],
    iconAnchor: [14, 26],
})

const SelectorUbicacion = ({
    onSeleccion,
}: {
    onSeleccion: (lat: number, lon: number) => void
}) => {
    useMapEvents({
        click(e) {
            onSeleccion(e.latlng.lat, e.latlng.lng)
        },
    })
    return null
}

const NuevaDenuncia = () => {
    const [descripcion, setDescripcion] = useState('')
    const [lat, setLat] = useState(-16.3667)
    const [lon, setLon] = useState(-60.95)
    const [denunciante, setDenunciante] = useState('Anónimo')
    const [imagen, setImagen] = useState<File | null>(null)
    const [resultado, setResultado] = useState<ResultadoPipeline | null>(null)
    const [error, setError] = useState('')
    const [enviando, setEnviando] = useState(false)

    const enviar = async (e: FormEvent) => {
        e.preventDefault()
        setError('')
        setResultado(null)
        setEnviando(true)
        try {
            const datos = {
                descripcion,
                latitud: lat,
                longitud: lon,
                nombre_denunciante: denunciante,
            }
            const r = imagen
                ? await AbtService.crearDenunciaConImagen({ ...datos, imagen })
                : await AbtService.crearDenuncia(datos)
            setResultado(r)
        } catch (err) {
            setError(err instanceof Error ? err.message : String(err))
        } finally {
            setEnviando(false)
        }
    }

    return (
        <>
            <div className="abt-encabezado">
                <h3> Nueva denuncia — prueba del agente de derivación</h3>
            </div>

            <div className="abt-tarjeta">
                <form className="abt-form-grid" onSubmit={enviar}>
                    <div className="full">
                        <label className="abt-label" htmlFor="descripcion">
                            Descripción del hecho
                        </label>
                        <textarea
                            required
                            id="descripcion"
                            className="abt-textarea"
                            rows={3}
                            value={descripcion}
                            placeholder='Ej: "Incendio forestal con llamas y humo" o "Desmonte ilegal con topadoras"'
                            minLength={5}
                            onChange={(e) => setDescripcion(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="abt-label" htmlFor="lat">
                            Latitud
                        </label>
                        <Input
                            id="lat"
                            type="number"
                            step="0.0001"
                            value={lat}
                            onChange={(e) => setLat(Number(e.target.value))}
                        />
                    </div>
                    <div>
                        <label className="abt-label" htmlFor="lon">
                            Longitud
                        </label>
                        <Input
                            id="lon"
                            type="number"
                            step="0.0001"
                            value={lon}
                            onChange={(e) => setLon(Number(e.target.value))}
                        />
                    </div>

                    <div className="full">
                        <label className="abt-label">
                            Ubicación (clic en el mapa)
                        </label>
                        <div className="abt-mapa-mini">
                            <MapContainer
                                center={CENTRO}
                                zoom={5}
                                style={{ height: '100%', width: '100%' }}
                            >
                                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                                <SelectorUbicacion
                                    onSeleccion={(la, lo) => {
                                        setLat(Number(la.toFixed(4)))
                                        setLon(Number(lo.toFixed(4)))
                                    }}
                                />
                                <Marker position={[lat, lon]} icon={icono} />
                            </MapContainer>
                        </div>
                    </div>

                    <div>
                        <label className="abt-label" htmlFor="denunciante">
                            Denunciante
                        </label>
                        <Input
                            id="denunciante"
                            value={denunciante}
                            onChange={(e) => setDenunciante(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="abt-label" htmlFor="imagen">
                            Evidencia fotográfica (opcional)
                        </label>
                        <input
                            id="imagen"
                            className="abt-file"
                            type="file"
                            accept="image/jpeg,image/png"
                            onChange={(e) => setImagen(e.target.files?.[0] ?? null)}
                        />
                    </div>

                    <div className="full abt-fila">
                        <Button variant="solid" type="submit" loading={enviando}>
                            {enviando
                                ? 'Procesando con agentes IA...'
                                : 'Enviar denuncia'}
                        </Button>
                        <span style={{ fontSize: '.85rem', opacity: 0.7 }}>
                            Desmonte → +591 70940008 · Incendio → NASA FIRMS +
                            derivación
                        </span>
                    </div>
                </form>

                {error && (
                    <div className="abt-error" style={{ marginTop: '1rem' }}>
                        {error}
                    </div>
                )}

                {resultado && (
                    <div
                        className={`abt-tarjeta abt-panel-resultado ${
                            resultado.evidencia_rechazada ? 'rechazado' : ''
                        }`}
                    >
                        <h4>Resultado del pipeline multi-agente</h4>
                        <p>
                            <strong>Ticket:</strong>{' '}
                            <span className="abt-mono">{resultado.ticket_id}</span>{' '}
                            <Badge tipo={resultado.categoria} />{' '}
                            <Badge tipo={resultado.prioridad} />
                        </p>
                        <p>{resultado.mensaje}</p>

                        {resultado.derivado_a && (
                            <p>
                                📤 <strong>Derivado por Telegram a:</strong>{' '}
                                <span className="abt-mono">
                                    {resultado.derivado_a}
                                </span>{' '}
                                — modo:{' '}
                                <Badge
                                    tipo={
                                        resultado.modo_envio === 'no-enviado'
                                            ? 'fallo'
                                            : 'ok'
                                    }
                                />{' '}
                                {resultado.modo_envio}
                            </p>
                        )}

                        {resultado.firms?.verificado && (
                            <p>
                                🛰️ <strong>NASA FIRMS:</strong>{' '}
                                {resultado.firms.confirmado
                                    ? `✅ CONFIRMADO — ${resultado.firms.focos_cercanos} foco(s), el más cercano a ${resultado.firms.distancia_km} km`
                                    : '⚠️ Sin focos activos cerca'}{' '}
                                <span style={{ opacity: 0.7 }}>
                                    ({resultado.firms.detalle})
                                </span>
                            </p>
                        )}

                        {resultado.area_protegida?.en_area_protegida && (
                            <p>
                                🌳 <strong>Área protegida:</strong>{' '}
                                {resultado.area_protegida.nombre_area} — prioridad
                                elevada
                            </p>
                        )}

                        {resultado.evidencia_guardada && (
                            <p className="abt-exito">
                                📸 Evidencia verificada como real y guardada en MinIO
                            </p>
                        )}
                        {resultado.evidencia_rechazada && (
                            <p className="abt-error">
                                🚫 Imagen rechazada por el agente de visión:{' '}
                                {resultado.evidencia_rechazada}
                            </p>
                        )}
                    </div>
                )}
            </div>
        </>
    )
}

export default NuevaDenuncia
