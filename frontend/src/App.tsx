import './App.css'
import { usePetGame } from './hooks/usePetGame'
import { PetForm } from './components/PetForm'
import { PetAvatar } from './components/PetAvatar'
import { PetStats } from './components/PetStats'
import { PetActions } from './components/PetActions'

function App() {
    const {
        petName,
        setPetName,
        isGameStarted,
        stats,
        currentMood,
        handleSubmit,
        handleAction
    } = usePetGame()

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

                    <PetActions onAction={handleAction} />
                </div>
            )}
        </main>
    )
}

export default App