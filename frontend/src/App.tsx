import { useState, useEffect } from 'react'
import type { FormEvent } from 'react'
import './App.css'

enum Action {
    EAT = 'EAT',
    PLAY = 'PLAY',
    SLEEP = 'SLEEP'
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

    return (
        <>
            <h1>Digital Pet Game</h1>

            {!isGameStarted ? (
                <form onSubmit={handleSubmit}>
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
                <div>
                    <h2 className="pet-name">{petName}</h2>

                    <div className="pet-stats">
                        <div className="stat">
                            <span>Hunger</span>
                            <span className="stat-value">{stats.hunger}</span>
                        </div>

                        <div className="stat">
                            <span>Happiness</span>
                            <span className="stat-value">{stats.happiness}</span>
                        </div>

                        <div className="stat">
                            <span>Energy</span>
                            <span className="stat-value">{stats.energy}</span>
                        </div>
                    </div>

                    <div className="pet-actions">
                        <button
                            id="eat-action"
                            onClick={() => handleAction(Action.EAT)}
                        >
                            Eat
                        </button>

                        <button
                            id="play-action"
                            onClick={() => handleAction(Action.PLAY)}
                        >
                            Play
                        </button>

                        <button
                            id="sleep-action"
                            onClick={() => handleAction(Action.SLEEP)}
                        >
                            Sleep
                        </button>
                    </div>
                </div>
            )}
        </>
    )
}

export default App
