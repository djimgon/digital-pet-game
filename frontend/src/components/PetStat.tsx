import { MAX_STAT_VALUE } from '../constants/pet'

interface PetStatProps {
    label: string
    value: number
    progressClassName: string
}

export function PetStat({
                            label,
                            value,
                            progressClassName
                        }: PetStatProps) {
    return (
        <div className="stat">
            <span>{label}</span>
            <span className="stat-value">{value}</span>

            <progress
                className={`stat-progress ${progressClassName}`}
                value={value}
                max={MAX_STAT_VALUE}
                aria-label={label}
            />
        </div>
    )
}