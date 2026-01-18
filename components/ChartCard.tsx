interface ChartCardProps {
  title?: string
  children: React.ReactNode
  className?: string
}

export default function ChartCard({
  title,
  children,
  className = '',
}: ChartCardProps) {
  return (
    <div
      className={`bg-card border border-card-border rounded-lg p-6 shadow-lg ${className}`}
    >
      {title && (
        <h3 className="text-xl font-semibold text-foreground mb-4">{title}</h3>
      )}
      {children}
    </div>
  )
}
