interface StatCardProps {
  title: string
  value: string | number
  subtitle?: string
  dateRange?: string
  children?: React.ReactNode
}

export default function StatCard({
  title,
  value,
  subtitle,
  dateRange,
  children,
}: StatCardProps) {
  return (
    <div className="bg-card border border-card-border rounded-lg p-6 shadow-lg">
      {children ? (
        children
      ) : (
        <>
          <div className="text-4xl font-bold text-foreground mb-2">{value}</div>
          <div className="text-muted text-sm mb-1">{subtitle || title}</div>
          {dateRange && (
            <div className="text-muted text-xs mt-2">{dateRange}</div>
          )}
        </>
      )}
    </div>
  )
}
