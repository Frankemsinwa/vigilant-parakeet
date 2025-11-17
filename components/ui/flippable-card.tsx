"use client"

import React, { useState, ReactNode } from "react"
import { cn } from "@/lib/utils"

interface FlippableCardProps {
  front: ReactNode
  back: ReactNode
  className?: string
}

export default function FlippableCard({ front, back, className }: FlippableCardProps) {
  const [isFlipped, setIsFlipped] = useState(false) // for click
  const [isHovered, setIsHovered] = useState(false) // for hover

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsFlipped(!isFlipped)
  }

  const showBack = isFlipped || isHovered

  return (
    <div
      className={cn("group h-full w-full [perspective:1000px]", className)}
      onClick={handleClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={cn(
          "relative h-full w-full transition-transform duration-700 [transform-style:preserve-3d]",
          showBack ? "[transform:rotateX(180deg)]" : ""
        )}
      >
        {/* Front Face */}
        <div className="absolute inset-0 w-full h-full [backface-visibility:hidden] rounded-3xl overflow-hidden">
          {front}
        </div>
        {/* Back Face */}
        <div className="absolute inset-0 w-full h-full [transform:rotateX(180deg)] [backface-visibility:hidden] rounded-3xl overflow-hidden">
          {back}
        </div>
      </div>
    </div>
  )
}
