import type React from 'react'

/**
 * The shape of a FontAwesome icon export (e.g. `faReact`): we only need the
 * viewBox size and path data, so there's no need for FontAwesome's runtime.
 */
export type FaIconDefinition = {
    icon: [
        width: number,
        height: number,
        ligatures: unknown,
        unicode: string,
        path: string | string[],
    ]
}

type FaIconProps = Omit<React.SVGProps<SVGSVGElement>, 'viewBox'> & {
    readonly icon: FaIconDefinition
}

/**
 * Render a FontAwesome icon as a plain inline SVG.
 * Replaces @fortawesome/react-fontawesome + fontawesome-svg-core (~140 kB) while
 * keeping the same icon artwork from the free-*-svg-icons packages.
 * @param {FaIconProps} props - Icon definition plus any SVG attributes (className, aria-hidden, ...)
 * @returns {React.ReactElement} Inline SVG element
 */
export function FaIcon({ icon, ...props }: FaIconProps): React.ReactElement {
    const [width, height, , , path] = icon.icon
    const paths = Array.isArray(path) ? path : [path]
    return (
        <svg
            aria-hidden="true"
            fill="currentColor"
            focusable="false"
            viewBox={`0 0 ${width} ${height}`}
            xmlns="http://www.w3.org/2000/svg"
            {...props}
        >
            {paths.map((d) => (
                <path d={d} key={d} />
            ))}
        </svg>
    )
}
