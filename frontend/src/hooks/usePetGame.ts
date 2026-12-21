import { useState, useEffect } from 'react'
import type { FormEvent } from 'react'
import type { PetStats } from '../types/pet'
import { Action } from '../enums/Action'
import {
    INITIAL_PET_STATS,
    PET_UPDATE_INTERVAL
} from '../constants/pet'
import { clampStat, getPetMood } from '../utils/pet'

export function usePetGame() {
    const [petName, setPetName] = useState<string>('')
    const [isGameStarted, setIsGameStarted] = useState<boolean>(false)

    const [stats, setStats] = useState<PetStats>(INITIAL_PET_STATS)

    useEffect(() => {
        if (!isGameStarted) {
            return
        }

        const intervalId = setInterval(() => {
            setStats((prevStats) => ({
                hunger: clampStat(prevStats.hunger + 10),
                happiness: clampStat(prevStats.happiness - 10),
                energy: clampStat(prevStats.energy + 10)
            }))
        }, PET_UPDATE_INTERVAL)

        return () => clearInterval(intervalId)
    }, [isGameStarted])

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        if (!petName.trim()) {
            return
        }

        setIsGameStarted(true)
    }

    const handleAction = (action: Action) => {
        setStats((prevStats) => {
            switch (action) {
                case Action.EAT:
                    return {
                        ...prevStats,
                        hunger: clampStat(prevStats.hunger - 20),
                        energy: clampStat(prevStats.energy + 10)
                    }

                case Action.PLAY:
                    return {
                        ...prevStats,
                        happiness: clampStat(prevStats.happiness + 20),
                        energy: clampStat(prevStats.energy - 15)
                    }

                case Action.SLEEP:
                    return {
                        ...prevStats,
                        hunger: clampStat(prevStats.hunger + 10),
                        energy: clampStat(prevStats.energy + 25)
                    }
            }
        })
    }

    const currentMood = getPetMood(stats)

    return {
        petName,
        setPetName,
        isGameStarted,
        stats,
        currentMood,
        handleSubmit,
        handleAction
    }
}