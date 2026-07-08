interface StatCardProps {
    etiqueta: string
    valor: number | string
    color?: 'rojo' | 'amarillo' | 'marron'
}

const StatCard = ({ etiqueta, valor, color }: StatCardProps) => {
    return (
        <div className={`abt-tarjeta abt-stat ${color ?? ''}`}>
            <div className="valor">{valor}</div>
            <div className="etiqueta">{etiqueta}</div>
        </div>
    )
}

export default StatCard
