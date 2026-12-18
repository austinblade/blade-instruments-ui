'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'
import * as RechartsPrimitive from 'recharts'
import type { TooltipValueType } from 'recharts'

const THEMES = { light: 'light', dark: 'dark' } as const

const INITIAL_DIMENSION = { width: 320, height: 200 } as const
type TooltipNameType = number | string

export type ChartConfig = Record<
  string,
  {
    label?: React.ReactNode
    icon?: React.ComponentType
  } & ({ color?: string; theme?: never } | { color?: never; theme: Record<keyof typeof THEMES, string> })
>

type ChartContextProps = {
  config: ChartConfig
}

const ChartContext = React.createContext<ChartContextProps | null>(null)

function useChart() {
  const context = React.useContext(ChartContext)

  if (!context) {
    throw new Error('useChart must be used within a <ChartContainer />')
  }

  return context
}

// The series colours, in order: a series with no color or theme of its own
// takes the next one. Ink first, then the brand colours that hold up as lines
// and fills on paper in both themes.
const SERIES = ['var(--ink)', 'var(--indigo)', 'var(--celadon)', 'var(--vermilion)', 'var(--graphite)'] as const

// Each series' colour as a [--color-<key>, value] pair. A theme pair becomes
// light-dark(), which follows the color-scheme the theme sets, so one value
// serves both themes.
function seriesColors(config: ChartConfig) {
  return Object.entries(config).map(([key, item], index) => {
    const color = item.theme
      ? `light-dark(${item.theme.light}, ${item.theme.dark})`
      : (item.color ?? SERIES[index % SERIES.length])
    return [`--color-${key}`, color] as const
  })
}

function ChartContainer({
  id,
  className,
  children,
  config,
  initialDimension = INITIAL_DIMENSION,
  ref,
  ...props
}: React.ComponentProps<'div'> & {
  config: ChartConfig
  children: React.ComponentProps<typeof RechartsPrimitive.ResponsiveContainer>['children']
  initialDimension?: {
    width: number
    height: number
  }
}) {
  const uniqueId = React.useId()
  const chartId = `chart-${id ?? uniqueId.replace(/:/g, '')}`
  const colors = seriesColors(config)
  const colorKey = JSON.stringify(colors)

  // The series colours are set as custom properties on the container through
  // its ref: runtime values, kept out of the markup's style attribute.
  const setColors = React.useCallback(
    (node: HTMLDivElement | null) => {
      if (node) for (const [name, value] of JSON.parse(colorKey) as [string, string][]) node.style.setProperty(name, value)
      if (typeof ref === 'function') ref(node)
      else if (ref) ref.current = node
    },
    [colorKey, ref],
  )

  return (
    <ChartContext.Provider value={{ config }}>
      <div
        ref={setColors}
        data-slot="chart"
        data-chart={chartId}
        className={cn(
          [
            'flex aspect-video justify-center text-small',
            // Recharts draws its furniture in fixed greys; these put it on the rule and
            // set the ticks in the pixel face. They override the presentation
            // attributes, so the furniture follows the theme.
            '[&_.recharts-cartesian-axis-tick-value]:fill-muted-foreground [&_.recharts-cartesian-axis-tick-value]:font-pixel [&_.recharts-cartesian-axis-tick-value]:text-pixel-label',
            '[&_.recharts-cartesian-grid_line]:stroke-rule [&_.recharts-polar-grid_[stroke]]:stroke-rule [&_.recharts-reference-line_[stroke]]:stroke-rule',
            '[&_.recharts-curve.recharts-tooltip-cursor]:stroke-rule [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-radial-bar-background-sector]:fill-muted',
            // White dot centres and sector edges become the page's paper.
            '[&_.recharts-line-dot]:fill-background [&_.recharts-area-dot]:fill-background [&_.recharts-active-dot_.recharts-dot]:stroke-background [&_.recharts-sector[stroke]]:stroke-background',
            '[&_.recharts-layer]:outline-hidden [&_.recharts-sector]:outline-hidden',
          ],
          className,
        )}
        {...props}
      >
        <RechartsPrimitive.ResponsiveContainer initialDimension={initialDimension}>
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  )
}

/**
 * Kept so code written against shadcn's chart compiles. ChartContainer sets the
 * series colours itself now, so this renders nothing.
 * @deprecated Not needed: ChartContainer sets the colours.
 */
function ChartStyle(_: { id: string; config: ChartConfig }) {
  return null
}

const ChartTooltip = RechartsPrimitive.Tooltip

function ChartTooltipContent({
  active,
  payload,
  className,
  indicator = 'dot',
  hideLabel = false,
  hideIndicator = false,
  label,
  labelFormatter,
  labelClassName,
  formatter,
  color,
  nameKey,
  labelKey,
}: React.ComponentProps<typeof RechartsPrimitive.Tooltip> &
  React.ComponentProps<'div'> & {
    hideLabel?: boolean
    hideIndicator?: boolean
    indicator?: 'line' | 'dot' | 'dashed'
    nameKey?: string
    labelKey?: string
  } & Omit<RechartsPrimitive.DefaultTooltipContentProps<TooltipValueType, TooltipNameType>, 'accessibilityLayer'>) {
  const { config } = useChart()

  const tooltipLabel = React.useMemo(() => {
    if (hideLabel || !payload?.length) {
      return null
    }

    const [item] = payload
    const key = `${labelKey ?? item?.dataKey ?? item?.name ?? 'value'}`
    const itemConfig = getPayloadConfigFromPayload(config, item, key)
    const value = !labelKey && typeof label === 'string' ? (config[label]?.label ?? label) : itemConfig?.label

    if (labelFormatter) {
      return <div className={cn('font-medium', labelClassName)}>{labelFormatter(value, payload)}</div>
    }

    if (!value) {
      return null
    }

    return <div className={cn('font-medium', labelClassName)}>{value}</div>
  }, [label, labelFormatter, payload, hideLabel, labelClassName, config, labelKey])

  if (!active || !payload?.length) {
    return null
  }

  const nestLabel = payload.length === 1 && indicator !== 'dot'

  return (
    <div
      className={cn(
        'grid items-start gap-1 border bg-popover px-3 py-2 text-small text-popover-foreground',
        className,
      )}
    >
      {!nestLabel ? tooltipLabel : null}
      <div className="grid gap-1">
        {payload
          .filter((item) => item.type !== 'none')
          .map((item, index) => {
            const key = `${nameKey ?? item.name ?? item.dataKey ?? 'value'}`
            const itemConfig = getPayloadConfigFromPayload(config, item, key)
            const indicatorColor = color ?? item.payload?.fill ?? item.color

            return (
              <div
                key={index}
                className={cn(
                  'flex w-full flex-wrap items-stretch gap-2 [&>svg:not([data-swatch])]:size-3 [&>svg:not([data-swatch])]:text-muted-foreground',
                  indicator === 'dot' && 'items-center',
                )}
              >
                {formatter && item?.value !== undefined && item.name ? (
                  formatter(item.value, item.name, item, index, item.payload)
                ) : (
                  <>
                    {itemConfig?.icon ? (
                      <itemConfig.icon />
                    ) : (
                      !hideIndicator && (
                        <Swatch color={indicatorColor} shape={indicator} nested={nestLabel} />
                      )
                    )}
                    <div
                      className={cn(
                        'flex flex-1 justify-between gap-4',
                        nestLabel ? 'items-end' : 'items-center',
                      )}
                    >
                      <div className="grid gap-1">
                        {nestLabel ? tooltipLabel : null}
                        <span className="text-muted-foreground">{itemConfig?.label ?? item.name}</span>
                      </div>
                      {item.value != null && (
                        <span className="font-mono font-medium text-foreground tabular-nums">
                          {typeof item.value === 'number' ? item.value.toLocaleString() : String(item.value)}
                        </span>
                      )}
                    </div>
                  </>
                )}
              </div>
            )
          })}
      </div>
    </div>
  )
}

const ChartLegend = RechartsPrimitive.Legend

function ChartLegendContent({
  className,
  hideIcon = false,
  payload,
  verticalAlign = 'bottom',
  nameKey,
}: React.ComponentProps<'div'> & {
  hideIcon?: boolean
  nameKey?: string
} & RechartsPrimitive.DefaultLegendContentProps) {
  const { config } = useChart()

  if (!payload?.length) {
    return null
  }

  return (
    <div className={cn('flex flex-wrap items-center justify-center gap-4', verticalAlign === 'top' ? 'pb-3' : 'pt-3', className)}>
      {payload
        .filter((item) => item.type !== 'none')
        .map((item, index) => {
          const key = `${nameKey ?? item.dataKey ?? 'value'}`
          const itemConfig = getPayloadConfigFromPayload(config, item, key)

          return (
            <div
              key={index}
              className="flex items-center gap-2 [&>svg:not([data-swatch])]:size-3 [&>svg:not([data-swatch])]:text-muted-foreground"
            >
              {itemConfig?.icon && !hideIcon ? (
                <itemConfig.icon />
              ) : (
                <Swatch color={item.color} shape="dot" />
              )}
              {itemConfig?.label}
            </div>
          )
        })}
    </div>
  )
}

// A series' key: a square, a bar or a dashed rule in the series' colour. Drawn
// in SVG so the colour, which arrives at runtime, is a fill attribute rather
// than an inline style.
function Swatch({
  color,
  shape,
  nested = false,
}: {
  color?: string
  shape: 'line' | 'dot' | 'dashed'
  nested?: boolean
}) {
  if (shape === 'dot') {
    return (
      <svg data-swatch="" viewBox="0 0 1 1" aria-hidden="true" className="size-2 shrink-0 self-center">
        <rect width="1" height="1" fill={color} />
      </svg>
    )
  }
  return (
    <svg
      data-swatch=""
      viewBox="0 0 4 16"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn('w-1 shrink-0 self-stretch', nested && shape === 'dashed' && 'my-1')}
    >
      {shape === 'line' ? (
        <rect width="4" height="16" fill={color} />
      ) : (
        <line x1="2" y1="0" x2="2" y2="16" stroke={color} strokeWidth="2" strokeDasharray="2 2" />
      )}
    </svg>
  )
}

function getPayloadConfigFromPayload(config: ChartConfig, payload: unknown, key: string) {
  if (typeof payload !== 'object' || payload === null) {
    return undefined
  }

  const payloadPayload =
    'payload' in payload && typeof payload.payload === 'object' && payload.payload !== null
      ? payload.payload
      : undefined

  let configLabelKey: string = key

  if (key in payload && typeof payload[key as keyof typeof payload] === 'string') {
    configLabelKey = payload[key as keyof typeof payload] as string
  } else if (
    payloadPayload &&
    key in payloadPayload &&
    typeof payloadPayload[key as keyof typeof payloadPayload] === 'string'
  ) {
    configLabelKey = payloadPayload[key as keyof typeof payloadPayload] as string
  }

  return configLabelKey in config ? config[configLabelKey] : config[key]
}

export { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent, ChartStyle }
