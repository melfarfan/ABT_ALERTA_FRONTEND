const Badge = ({ tipo }: { tipo: string }) => {
    return <span className={`abt-badge ${tipo}`}>{tipo.replace('_', ' ')}</span>
}

export default Badge
