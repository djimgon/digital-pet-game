import { useState } from 'react'
import type { FormEvent } from 'react'
import './App.css'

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

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        if (!petName.trim()) {
            return
        }

        setIsGameStarted(true)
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
                </div>
            )}
        </>
    )
}

export default App
