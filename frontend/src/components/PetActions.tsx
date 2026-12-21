import { Action } from '../enums/Action'

interface PetActionsProps {
    onAction: (action: Action) => void
}

export function PetActions({ onAction }: PetActionsProps) {
    return (
        <div className="pet-actions">
            <button
                id="eat-action"
                onClick={() => onAction(Action.EAT)}
            >
                <span className="action-icon" aria-hidden="true">🍔</span>
                Eat
            </button>

            <button
                id="play-action"
                onClick={() => onAction(Action.PLAY)}
            >
                <span className="action-icon" aria-hidden="true">🎾</span>
                Play
            </button>

            <button
                id="sleep-action"
                onClick={() => onAction(Action.SLEEP)}
            >
                <span className="action-icon" aria-hidden="true">🌙</span>
                Sleep
            </button>
        </div>
    )
}