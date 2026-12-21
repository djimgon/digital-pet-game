import { useState, useEffect } from 'react'
import type { FormEvent } from 'react'
import './App.css'
import type { PetStats } from './types/pet'
import { Action } from './enums/Action'
import { PetMood } from './enums/PetMood'
import {
    INITIAL_PET_STATS,
    PET_MOOD_EMOJIS,
    PET_UPDATE_INTERVAL,
    MIN_STAT_VALUE,
    MAX_STAT_VALUE
} from './constants/pet'


function App() {
    const [petName, setPetName] = useState<string>('')
    const [isGameStarted, setIsGameStarted] = useState<boolean>(false)

    const [stats, setStats] = useState<PetStats>(INITIAL_PET_STATS)

    useEffect(() => {
        if (!isGameStarted) {
            return
        }

        const intervalId = setInterval(() => {
            setStats((prevStats) => ({
                hunger: Math.min(MAX_STAT_VALUE, prevStats.hunger + 10),
                happiness: Math.max(MIN_STAT_VALUE, prevStats.happiness - 10),
                energy: Math.min(MAX_STAT_VALUE, prevStats.energy + 10)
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
                        hunger: Math.max(MIN_STAT_VALUE, prevStats.hunger - 20),
                        energy: Math.min(MAX_STAT_VALUE, prevStats.energy + 10)
                    }

                case Action.PLAY:
                    return {
                        ...prevStats,
                        happiness: Math.min(MAX_STAT_VALUE, prevStats.happiness + 20),
                        energy: Math.max(MIN_STAT_VALUE, prevStats.energy - 15)
                    }

                case Action.SLEEP:
                    return {
                        ...prevStats,
                        hunger: Math.min(MAX_STAT_VALUE, prevStats.hunger + 10),
                        energy: Math.min(MAX_STAT_VALUE, prevStats.energy + 25)
                    }
            }
        })
    }

    const getPetMood = (): PetMood => {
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

    const currentMood = getPetMood()

    return (
        <main className="game-container">
            <h1>Digital Pet Game</h1>

            {!isGameStarted ? (
                <form className="pet-form" onSubmit={handleSubmit}>
                    <div className="welcome-avatar">
                        🐣
                    </div>

                    <h2>Meet your new friend!</h2>

                    <label htmlFor="pet-name">Name your pet</label>

                    <input
                        id="pet-name"
                        type="text"
                        placeholder="Enter your pet's name"
                        value={petName}
                        onChange={(event) => setPetName(event.target.value)}
                        required
                    />

                    <button type="submit">Start Game</button>
                </form>
            ) : (
                <div className="game-card">
                    <h2 className="pet-name">{petName}</h2>

                    <div className="pet-avatar">
                        {PET_MOOD_EMOJIS[currentMood]}
                    </div>

                    <div className="pet-mood">
                        {currentMood}
                    </div>

                    <div className="pet-stats">
                        <div className="stat">
                            <span>Hunger</span>
                            <span className="stat-value">{stats.hunger}</span>

                            <progress
                                className="stat-progress hunger-progress"
                                value={stats.hunger}
                                max={MAX_STAT_VALUE}
                                aria-label="Hunger"
                            />
                        </div>

                        <div className="stat">
                            <span>Happiness</span>
                            <span className="stat-value">{stats.happiness}</span>

                            <progress
                                className="stat-progress happiness-progress"
                                value={stats.happiness}
                                max={MAX_STAT_VALUE}
                                aria-label="Happiness"
                            />
                        </div>

                        <div className="stat">
                            <span>Energy</span>
                            <span className="stat-value">{stats.energy}</span>

                            <progress
                                className="stat-progress energy-progress"
                                value={stats.energy}
                                max={MAX_STAT_VALUE}
                                aria-label="Energy"
                            />
                        </div>
                    </div>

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