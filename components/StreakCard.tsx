interface StreakCardProps {
  value: number
  subtitle: string
}

export default function StreakCard({ value, subtitle }: StreakCardProps) {
  const percentage = Math.min((value / 30) * 100, 100)
  const circumference = 2 * Math.PI * 45
  const offset = circumference - (percentage / 100) * circumference

  return (
    <div className="bg-card border border-card-border rounded-lg p-6 shadow-lg">
      <div className="flex items-center justify-center">
        <div className="relative w-32 h-32">
          <svg className="transform -rotate-90 w-32 h-32">
            <circle
              cx="64"
              cy="64"
              r="45"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              className="text-accent"
            />
            <circle
              cx="64"
              cy="64"
              r="45"
              stroke="currentColor"
              strokeWidth="8"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              className="text-primary transition-all duration-500"
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-3xl font-bold text-foreground">{value}</div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-muted text-sm text-center mt-4">{subtitle}</div>
    </div>
  )
}
