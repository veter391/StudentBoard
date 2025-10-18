"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"

interface SlideInProps {
  children: React.ReactNode
  className?: string
  delay?: number
  duration?: number
  direction?: "left" | "right" | "up" | "down"
}

export function SlideIn({
  children,
  className,
  delay = 0,
  duration = 600,
  direction = "up"
}: SlideInProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true)
          }, delay)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current)
      }
    }
  }, [delay])

  const getTransform = () => {
    if (isVisible) return "translate-x-0 translate-y-0"

    switch (direction) {
      case "left":
        return "-translate-x-8 translate-y-0"
      case "right":
        return "translate-x-8 translate-y-0"
      case "up":
        return "translate-x-0 translate-y-8"
      case "down":
        return "translate-x-0 -translate-y-8"
      default:
        return "translate-x-0 translate-y-8"
    }
  }

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all ease-out",
        isVisible ? "opacity-100" : "opacity-0",
        getTransform(),
        className
      )}
      style={{
        transitionDuration: `${duration}ms`,
      }}
    >
      {children}
    </div>
  )
}
