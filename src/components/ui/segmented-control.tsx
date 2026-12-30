"use client"

import * as React from "react"
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs"

import { cn } from "@/lib/utils"

function SegmentedControlRoot({
  className,
  ...props
}: TabsPrimitive.Root.Props) {
  return (
    <TabsPrimitive.Root
      data-slot="segmented-control"
      className={cn("inline-flex", className)}
      {...props}
    />
  )
}

function SegmentedControlList({
  className,
  ...props
}: TabsPrimitive.List.Props) {
  return (
    <TabsPrimitive.List
      data-slot="segmented-control-list"
      className={cn(
        "relative inline-flex items-center rounded-full border border-black/6 bg-white/75 p-1 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_20px_rgba(0,0,0,0.07)] backdrop-blur-xl",
        className
      )}
      {...props}
    />
  )
}

function SegmentedControlIndicator({
  className,
  ...props
}: TabsPrimitive.Indicator.Props) {
  return (
    <TabsPrimitive.Indicator
      data-slot="segmented-control-indicator"
      className={cn(
        "absolute rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.08),0_4px_10px_rgba(0,0,0,0.07)] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]",
        "[left:var(--active-tab-left)] [top:var(--active-tab-top)] [width:var(--active-tab-width)] [height:var(--active-tab-height)]",
        className
      )}
      {...props}
    />
  )
}

function SegmentedControlTab({
  className,
  ...props
}: TabsPrimitive.Tab.Props) {
  return (
    <TabsPrimitive.Tab
      data-slot="segmented-control-tab"
      className={cn(
        "relative z-10 cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-medium tracking-[-0.01em] text-[#5f6b76] outline-none transition-colors duration-200 hover:text-[#20262b]",
        "focus-visible:ring-2 focus-visible:ring-[#0a84ff]/50",
        "aria-selected:font-semibold aria-selected:text-[#111417]",
        className
      )}
      {...props}
    />
  )
}

export {
  SegmentedControlRoot,
  SegmentedControlList,
  SegmentedControlIndicator,
  SegmentedControlTab,
}