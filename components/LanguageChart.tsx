'use client'

import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from 'chart.js'
import { Doughnut } from 'react-chartjs-2'
import { LanguageData } from '@/lib/constants'

ChartJS.register(ArcElement, Tooltip, Legend)

interface LanguageChartProps {
  data: LanguageData[]
}

export default function LanguageChart({ data }: LanguageChartProps) {
  const totalCommits = data.reduce((sum, lang) => sum + lang.commits, 0)

  const chartData = {
    labels: data.map((lang) => lang.name),
    datasets: [
      {
        data: data.map((lang) => lang.commits),
        backgroundColor: data.map((lang) => lang.color),
        borderColor: '#161b22',
        borderWidth: 2,
      },
    ],
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'right' as const,
        labels: {
          color: '#c9d1d9',
          font: {
            size: 12,
          },
          padding: 15,
          generateLabels: (chart: any) => {
            const data = chart.data
            if (data.labels.length && data.datasets.length) {
              return data.labels.map((label: string, i: number) => {
                const dataset = data.datasets[0]
                const value = dataset.data[i]
                const percentage = ((value / totalCommits) * 100).toFixed(1)
                return {
                  text: `${label} (${percentage}%)`,
                  fillStyle: dataset.backgroundColor[i],
                  strokeStyle: dataset.borderColor,
                  lineWidth: dataset.borderWidth,
                  hidden: false,
                  index: i,
                }
              })
            }
            return []
          },
        },
      },
      tooltip: {
        backgroundColor: '#161b22',
        titleColor: '#c9d1d9',
        bodyColor: '#c9d1d9',
        borderColor: '#30363d',
        borderWidth: 1,
        padding: 12,
        callbacks: {
          label: (context: any) => {
            const label = context.label || ''
            const value = context.parsed || 0
            const percentage = ((value / totalCommits) * 100).toFixed(1)
            return `${label}: ${value} commits (${percentage}%)`
          },
        },
      },
    },
  }

  return (
    <div className="h-80">
      <Doughnut data={chartData} options={options} />
    </div>
  )
}
