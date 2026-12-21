import { useState, useEffect } from 'react'
import type { FormEvent } from 'react'
import './App.css'
import type { PetStats as PetStatsData } from './types/pet'
import { Action } from './enums/Action'
import {
    INITIAL_PET_STATS,
    PET_UPDATE_INTERVAL
} from './constants/pet'
import { clampStat, getPetMood } from './utils/pet'
import { PetForm } from './components/PetForm'
import { PetAvatar } from './components/PetAvatar'
import { PetStats } from './components/PetStats'


function App() {
    const [petName, setPetName] = useState<string>('')
    const [isGameStarted, setIsGameStarted] = useState<boolean>(false)

    const [stats, setStats] = useState<PetStatsData>(INITIAL_PET_STATS)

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

    return (
        <main className="game-container">
            <h1>Digital Pet Game</h1>

            {!isGameStarted ? (
                <PetForm
                    petName={petName}
                    onNameChange={setPetName}
                    onSubmit={handleSubmit}
                />
            ) : (
                <div className="game-card">
                    <PetAvatar
                        petName={petName}
                        mood={currentMood}
                    />

                    <PetStats stats={stats} />

                    <div className="pet-actions">
                        <button
                            id="eat-action"
                            onClick={() => handleAction(Action.EAT)}
                        >
                            <span className="action-icon" aria-hidden="true">🍔</span>
                            Eat
                        </button>

                        <button
                            id="play-action"
                            onClick={() => handleAction(Action.PLAY)}
                        >
                            <span className="action-icon" aria-hidden="true">🎾</span>
                            Play
                        </button>

                        <button
                            id="sleep-action"
                            onClick={() => handleAction(Action.SLEEP)}
                        >
                            <span className="action-icon" aria-hidden="true">🌙</span>
                            Sleep
                        </button>
                    </div>
                </div>
            )}
        </main>
    )
}

export default App