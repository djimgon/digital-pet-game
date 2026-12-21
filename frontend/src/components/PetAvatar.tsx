import { PET_MOOD_EMOJIS } from '../constants/pet'
import type { PetMood } from '../enums/PetMood'

interface PetAvatarProps {
    petName: string
    mood: PetMood
}

export function PetAvatar({ petName, mood }: PetAvatarProps) {
    return (
        <>
            <h2 className="pet-name">{petName}</h2>

            <div className="pet-avatar">
                {PET_MOOD_EMOJIS[mood]}
            </div>

            <div className="pet-mood">
                {mood}
            </div>
        </>
    )
}