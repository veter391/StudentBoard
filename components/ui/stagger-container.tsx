"use client"

import { Children, cloneElement, isValidElement } from "react"

interface StaggerContainerProps {
  children: React.ReactNode
  staggerDelay?: number
  className?: string
}

/**
 * Wrapper component that staggers the animation delay of its children
 * Use with FadeIn or SlideIn components
 */
export function StaggerContainer({
  children,
  staggerDelay = 100,
  className
}: StaggerContainerProps) {
  return (
    <div className={className}>
      {Children.map(children, (child, index) => {
        if (isValidElement(child)) {
          return cloneElement(child, {
            ...child.props,
            delay: (child.props.delay || 0) + index * staggerDelay,
          } as any)
        }
        return child
      })}
    </div>
  )
}
