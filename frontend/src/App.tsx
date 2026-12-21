import { useState, useEffect } from 'react'
import type { FormEvent } from 'react'
import './App.css'

enum Action {
    EAT = 'EAT',
    PLAY = 'PLAY',
    SLEEP = 'SLEEP'
}

enum PetMood {
    HAPPY = 'HAPPY',
    EXCITED = 'EXCITED',
    CONTENT = 'CONTENT',
    SAD = 'SAD',
    TIRED = 'TIRED',
    SICK = 'SICK',
    HUNGRY = 'HUNGRY'
}

const PET_MOOD_EMOJIS: Record<PetMood, string> = {
    [PetMood.HAPPY]: '😊',
    [PetMood.EXCITED]: '🤩',
    [PetMood.CONTENT]: '😌',
    [PetMood.SAD]: '😢',
    [PetMood.TIRED]: '😴',
    [PetMood.SICK]: '🤒',
    [PetMood.HUNGRY]: '🤤'
}

interface PetStats {
    hunger: number
    happiness: number
    energy: number
}

function App() {
    const [petName, setPetName] = useState<string>('')
    const [isGameStarted, setIsGameStarted] = useState<boolean>(false)

    const [stats, setStats] = useState<PetStats>({
        hunger: 0,
        happiness: 100,
        energy: 100
    })

    useEffect(() => {
        if (!isGameStarted) {
            return
        }

        const intervalId = setInterval(() => {
            setStats((prevStats) => ({
                hunger: Math.min(100, prevStats.hunger + 10),
                happiness: Math.max(0, prevStats.happiness - 10),
                energy: Math.min(100, prevStats.energy + 10)
            }))
        }, 1000)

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
                        hunger: Math.max(0, prevStats.hunger - 20),
                        energy: Math.min(100, prevStats.energy + 10)
                    }

                case Action.PLAY:
                    return {
                        ...prevStats,
                        happiness: Math.min(100, prevStats.happiness + 20),
                        energy: Math.max(0, prevStats.energy - 15)
                    }

                case Action.SLEEP:
                    return {
                        ...prevStats,
                        hunger: Math.min(100, prevStats.hunger + 10),
                        energy: Math.min(100, prevStats.energy + 25)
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
                                max={100}
                                aria-label="Hunger"
                            />
                        </div>

                        <div className="stat">
                            <span>Happiness</span>
                            <span className="stat-value">{stats.happiness}</span>

                            <progress
                                className="stat-progress happiness-progress"
                                value={stats.happiness}
                                max={100}
                                aria-label="Happiness"
                            />
                        </div>

                        <div className="stat">
                            <span>Energy</span>
                            <span className="stat-value">{stats.energy}</span>

                            <progress
                                className="stat-progress energy-progress"
                                value={stats.energy}
                                max={100}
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