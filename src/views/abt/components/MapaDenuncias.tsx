/** Mapa nacional de Bolivia con las denuncias georreferenciadas. */
import { CircleMarker, MapContainer, Popup, TileLayer } from 'react-leaflet'
import Badge from './Badge'
import type { Denuncia } from '@/services/AbtService'

const CENTRO_BOLIVIA: [number, number] = [-16.5, -64.5]

const COLOR_CATEGORIA: Record<string, string> = {
    incendio: '#d22730',
    desmonte: '#7a4f2a',
    otro: '#5b6e60',
}

interface MapaDenunciasProps {
    denuncias: Denuncia[]
    mini?: boolean
}

const MapaDenuncias = ({ denuncias, mini }: MapaDenunciasProps) => {
    return (
        <div className={mini ? 'abt-mapa-mini' : 'abt-mapa'}>
            <MapContainer
                center={CENTRO_BOLIVIA}
                zoom={5}
                style={{ height: '100%', width: '100%' }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                {denuncias.map((d) => (
                    <CircleMarker
                        key={d.ticket_id}
                        center={[d.latitud, d.longitud]}
                        radius={
                            d.prioridad === 'critica'
                                ? 12
                                : d.prioridad === 'alta'
                                  ? 9
                                  : 7
                        }
                        pathOptions={{
                            color: COLOR_CATEGORIA[d.categoria] ?? COLOR_CATEGORIA.otro,
                            fillColor:
                                COLOR_CATEGORIA[d.categoria] ?? COLOR_CATEGORIA.otro,
                            fillOpacity: 0.65,
                            weight: 2,
                        }}
                    >
                        <Popup>
                            <strong className="abt-mono">{d.ticket_id}</strong>
                            <br />
                            <Badge tipo={d.categoria} /> <Badge tipo={d.prioridad} />{' '}
                            <Badge tipo={d.estado} />
                            <br />
                            {d.descripcion.slice(0, 120)}
                            {d.en_area_protegida && (
                                <>
                                    <br />🌳 <strong>{d.nombre_area_protegida}</strong>
                                </>
                            )}
                            {d.firms_confirmado && (
                                <>
                                    <br />
                                    🛰️ FIRMS confirmado
                                </>
                            )}
                        </Popup>
                    </CircleMarker>
                ))}
            </MapContainer>
        </div>
    )
}

export default MapaDenuncias
