import { MIN_STAT_VALUE, MAX_STAT_VALUE } from '../constants/pet'

export const clampStat = (value: number): number => {
    return Math.min(MAX_STAT_VALUE, Math.max(MIN_STAT_VALUE, value))
}