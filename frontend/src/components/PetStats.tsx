import type { PetStats as PetStatsData } from '../types/pet'
import { PetStat } from './PetStat'

interface PetStatsProps {
    stats: PetStatsData
}

export function PetStats({ stats }: PetStatsProps) {
    return (
        <div className="pet-stats">
            <PetStat
                label="Hunger"
                value={stats.hunger}
                progressClassName="hunger-progress"
            />

            <PetStat
                label="Happiness"
                value={stats.happiness}
                progressClassName="happiness-progress"
            />

            <PetStat
                label="Energy"
                value={stats.energy}
                progressClassName="energy-progress"
            />
        </div>
    )
}