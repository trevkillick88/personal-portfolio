import type React from 'react'

/**
 * Site Logo, the "T" follows the current text colour so it adapts to the theme.
 * @returns {React.ReactElement} - React Element
 */
export default function Logo(): React.ReactElement {
    return (
        <svg
            aria-hidden="true"
            className="h-8 w-auto text-gray-400 dark:text-white"
            viewBox="0 0 105.2 97.8"
            xmlns="http://www.w3.org/2000/svg"
        >
            <polygon
                fill="#ff8200"
                points="54.3 38.5 54.3 38.5 68.1 48.9 105.2 20.8 105.2 0 54.3 38.5"
            />

            <polygon
                fill="currentColor"
                points="60.5 14.7 73.4 4.8 0 4.8 0 19.4 21.1 19.4 21.1 92.9 36.7 92.9 36.7 19.4 54.3 19.4 60.5 14.7"
            />

            <polygon
                fill="#b94700"
                points="105.2 97.8 54.3 59.3 54.3 38.5 105.2 77 105.2 97.8"
            />
        </svg>
    )
}
