import React, { ReactNode } from "react"

interface Props {
  offset?: string
  children?: ReactNode
}

/**
 * Reveals its children as they scroll into view. Pure CSS (scroll-driven
 * animation), so content stays visible without JavaScript, in browsers
 * that lack support, and for users who prefer reduced motion.
 */
export default function SlideUp({ children }: Props) {
  return <div className="reveal relative">{children}</div>
}
