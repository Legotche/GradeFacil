import React, { useCallback } from "react"
import { cn } from "~/lib/utils"

type Props = {
    children: React.ReactNode
    className?: string
}

export function ScrollOnHover({ children, className }: Props) {
    const onEnter = useCallback((e: React.MouseEvent<HTMLSpanElement>) => {
        const container = e.currentTarget
        const text = container.firstElementChild as HTMLElement | null
        if (!text) return
        const excesso = Math.round(text.scrollWidth - container.clientWidth)
        if (excesso > 2) {
            container.style.setProperty("--rolar-x", `${-(excesso + 12)}px`)
            container.style.setProperty("--rolar-dur", `${Math.max(2.5, (excesso + 12) / 30)}s`)
            container.setAttribute("data-overflow", "true")
        }
    }, [])

    const onLeave = useCallback((e: React.MouseEvent<HTMLSpanElement>) => {
        e.currentTarget.removeAttribute("data-overflow")
    }, [])

    return (
        <span
            className={cn("sh-scroll", className)}
            onMouseEnter={onEnter}
            onMouseLeave={onLeave}
        >
            <span className="sh-text">{children}</span>
        </span>
    )
}

export default ScrollOnHover
