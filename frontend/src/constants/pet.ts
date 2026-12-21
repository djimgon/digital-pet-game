import { PetMood } from '../enums/PetMood'
import type { PetStats } from '../types/pet'

export const INITIAL_PET_STATS: PetStats = {
    hunger: 0,
    happiness: 100,
    energy: 100
}

export const PET_MOOD_EMOJIS: Record<PetMood, string> = {
    [PetMood.HAPPY]: '😊',
    [PetMood.EXCITED]: '🤩',
    [PetMood.CONTENT]: '😌',
    [PetMood.SAD]: '😢',
    [PetMood.TIRED]: '😴',
    [PetMood.SICK]: '🤒',
    [PetMood.HUNGRY]: '🤤'
}

export const PET_UPDATE_INTERVAL = 1000

export const MIN_STAT_VALUE = 0
export const MAX_STAT_VALUE = 100