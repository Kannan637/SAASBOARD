"use client"

import React from "react"

import { cn } from "@/lib/utils"

export interface ProgressiveBlurProps {
  className?: string
  height?: string
  position?: "top" | "bottom" | "both"
  blurLevels?: number[]
  fixed?: boolean
  children?: React.ReactNode
}

function roundPct(value: number): number {
  return Number(value.toFixed(3))
}

export function ProgressiveBlur({
  className,
  height = "30%",
  position = "bottom",
  blurLevels = [0.5, 1, 2, 4, 8, 12, 16, 20],
  fixed = false,
}: ProgressiveBlurProps) {
  if (blurLevels.length === 0) {
    return null
  }

  const step = 100 / Math.max(blurLevels.length, 2)
  const direction = position === "top" ? "to top" : "to bottom"
  const bothGradient =
    "linear-gradient(rgba(0,0,0,0) 0%, rgba(0,0,0,1) 5%, rgba(0,0,0,1) 95%, rgba(0,0,0,0) 100%)"

  const firstStop1 = roundPct(step)
  const firstStop2 = roundPct(Math.min(100, step * 2))
  const firstStop3 = roundPct(Math.min(100, step * 3))
  const firstMaskGradient =
    position === "both"
      ? bothGradient
      : firstStop2 >= 100
        ? `linear-gradient(${direction}, rgba(0,0,0,0) 0%, rgba(0,0,0,1) ${firstStop1}%, rgba(0,0,0,1) 100%)`
        : `linear-gradient(${direction}, rgba(0,0,0,0) 0%, rgba(0,0,0,1) ${firstStop1}%, rgba(0,0,0,1) ${firstStop2}%, rgba(0,0,0,0) ${firstStop3}%)`

  // Create array with length equal to blurLevels.length - 2 (for middle layers between first and last)
  const divElements = Array(Math.max(blurLevels.length - 2, 0)).fill(null)

  const lastStartPercent = roundPct(100 - step)
  const lastMaskGradient =
    position === "both"
      ? bothGradient
      : `linear-gradient(${direction}, rgba(0,0,0,0) ${lastStartPercent}%, rgba(0,0,0,1) 100%)`

  return (
    <div
      className={cn(
        "gradient-blur pointer-events-none inset-x-0 z-10",
        fixed ? "fixed" : "absolute",
        position === "top"
          ? "top-0"
          : position === "bottom"
            ? "bottom-0"
            : "inset-y-0",
        className
      )}
      style={{
        height: position === "both" ? "100%" : height,
        ...(fixed
          ? {
              position: "fixed",
              left: 0,
              right: 0,
              ...(position === "bottom"
                ? { bottom: 0 }
                : position === "top"
                  ? { top: 0 }
                  : { top: 0, bottom: 0 }),
            }
          : {}),
      }}
    >
      {/* First blur layer */}
      <div
        className="absolute inset-0"
        style={{
          zIndex: 1,
          backdropFilter: `blur(${blurLevels[0]}px)`,
          WebkitBackdropFilter: `blur(${blurLevels[0]}px)`,
          maskImage: firstMaskGradient,
          WebkitMaskImage: firstMaskGradient,
        }}
      />

      {/* Middle blur layers */}
      {divElements.map((_, index) => {
        const blurIndex = index + 1
        const startPercent = roundPct(blurIndex * step)
        const midPercent = roundPct((blurIndex + 1) * step)
        const endPercent = roundPct(Math.min(100, (blurIndex + 2) * step))
        const fadeOutPercent = roundPct(Math.min(100, (blurIndex + 3) * step))

        const maskGradient =
          position === "both"
            ? bothGradient
            : endPercent >= 100
              ? `linear-gradient(${direction}, rgba(0,0,0,0) ${startPercent}%, rgba(0,0,0,1) ${midPercent}%, rgba(0,0,0,1) ${endPercent}%)`
              : `linear-gradient(${direction}, rgba(0,0,0,0) ${startPercent}%, rgba(0,0,0,1) ${midPercent}%, rgba(0,0,0,1) ${endPercent}%, rgba(0,0,0,0) ${fadeOutPercent}%)`

        return (
          <div
            key={`blur-${index}`}
            className="absolute inset-0"
            style={{
              zIndex: index + 2,
              backdropFilter: `blur(${blurLevels[blurIndex]}px)`,
              WebkitBackdropFilter: `blur(${blurLevels[blurIndex]}px)`,
              maskImage: maskGradient,
              WebkitMaskImage: maskGradient,
            }}
          />
        )
      })}

      {/* Last blur layer */}
      {blurLevels.length > 1 && (
        <div
          className="absolute inset-0"
          style={{
            zIndex: blurLevels.length,
            backdropFilter: `blur(${blurLevels[blurLevels.length - 1]}px)`,
            WebkitBackdropFilter: `blur(${blurLevels[blurLevels.length - 1]}px)`,
            maskImage: lastMaskGradient,
            WebkitMaskImage: lastMaskGradient,
          }}
        />
      )}
    </div>
  )
}
