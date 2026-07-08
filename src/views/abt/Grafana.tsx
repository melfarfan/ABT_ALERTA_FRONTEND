/** Dashboard Grafana embebido (ADMIN). */
const GRAFANA_URL: string =
    import.meta.env.VITE_GRAFANA_URL ??
    'http://localhost:3001/d/abt-alerta/abt-alerta-panel-nacional?orgId=1&kiosk'

const Grafana = () => {
    return (
        <>
            <div className="abt-encabezado">
                <h3>📈 Métricas en Grafana</h3>
                <a
                    href={GRAFANA_URL.replace('&kiosk', '')}
                    target="_blank"
                    rel="noreferrer"
                >
                    Abrir en Grafana ↗
                </a>
            </div>
            <iframe
                className="abt-grafana-frame"
                src={GRAFANA_URL}
                title="Dashboard ABT Alerta"
            />
        </>
    )
}

export default Grafana
