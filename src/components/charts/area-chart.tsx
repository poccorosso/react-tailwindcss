import {
  AreaChart as RechartsAreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { useAppSelector } from '@/store'
import { selectEffectiveTheme } from '@/store/slices/themeSlice'

interface AreaChartProps {
  data: Array<Record<string, any>>
  areas: Array<{
    dataKey: string
    fill?: string
    stroke?: string
    name?: string
  }>
  xAxisKey: string
  height?: number
  className?: string
  stacked?: boolean
}

const defaultColors = [
  { fill: '#3b82f6', stroke: '#2563eb' }, // blue
  { fill: '#ef4444', stroke: '#dc2626' }, // red
  { fill: '#10b981', stroke: '#059669' }, // green
  { fill: '#f59e0b', stroke: '#d97706' }, // yellow
  { fill: '#8b5cf6', stroke: '#7c3aed' }, // purple
  { fill: '#06b6d4', stroke: '#0891b2' }, // cyan
  { fill: '#f97316', stroke: '#ea580c' }, // orange
  { fill: '#84cc16', stroke: '#65a30d' }, // lime
]

export function AreaChart({
  data,
  areas,
  xAxisKey,
  height = 300,
  className,
  stacked = false,
}: AreaChartProps) {
  const theme = useAppSelector(selectEffectiveTheme)
  
  const textColor = theme === 'dark' ? '#e5e7eb' : '#374151'
  const gridColor = theme === 'dark' ? '#374151' : '#e5e7eb'

  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height={height}>
        <RechartsAreaChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <defs>
            {areas.map((area, index) => {
              const colors = defaultColors[index % defaultColors.length]
              const fillColor = area.fill || colors.fill
              return (
                <linearGradient key={area.dataKey} id={`gradient-${area.dataKey}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={fillColor} stopOpacity={0.8}/>
                  <stop offset="95%" stopColor={fillColor} stopOpacity={0.1}/>
                </linearGradient>
              )
            })}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
          <XAxis 
            dataKey={xAxisKey} 
            stroke={textColor}
            fontSize={12}
          />
          <YAxis 
            stroke={textColor}
            fontSize={12}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: theme === 'dark' ? '#1f2937' : '#ffffff',
              border: `1px solid ${gridColor}`,
              borderRadius: '6px',
              color: textColor,
            }}
          />
          <Legend />
          {areas.map((area, index) => {
            const colors = defaultColors[index % defaultColors.length]
            return (
              <Area
                key={area.dataKey}
                type="monotone"
                dataKey={area.dataKey}
                stackId={stacked ? 'stack' : area.dataKey}
                stroke={area.stroke || colors.stroke}
                fill={`url(#gradient-${area.dataKey})`}
                strokeWidth={2}
                name={area.name || area.dataKey}
              />
            )
          })}
        </RechartsAreaChart>
      </ResponsiveContainer>
    </div>
  )
}
