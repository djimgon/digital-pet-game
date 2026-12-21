import type {FormEvent} from 'react'

interface PetFormProps {
    petName: string
    onNameChange: (name: string) => void
    onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export function PetForm({
                            petName,
                            onNameChange,
                            onSubmit
                        }: PetFormProps) {
    return (
        <form className="pet-form" onSubmit={onSubmit}>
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
                onChange={(event) => onNameChange(event.target.value)}
                required
            />

            <button type="submit">Start Game</button>
        </form>
    )
}