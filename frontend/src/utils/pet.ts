import { MIN_STAT_VALUE, MAX_STAT_VALUE } from '../constants/pet'
import { PetMood } from '../enums/PetMood'
import type { PetStats } from '../types/pet'

export const clampStat = (value: number): number => {
    return Math.min(MAX_STAT_VALUE, Math.max(MIN_STAT_VALUE, value))
}

export const getPetMood = (stats: PetStats): PetMood => {
    if (stats.hunger > 70) {
        return PetMood.HUNGRY
    }

    if (stats.energy < 30) {
        return PetMood.TIRED
    }

    if (stats.happiness < 30) {
        return PetMood.SAD
    }

    if (stats.happiness > 80 && stats.energy > 70) {
        return PetMood.EXCITED
    }

    if (stats.happiness > 60) {
        return PetMood.HAPPY
    }

    return PetMood.CONTENT
}