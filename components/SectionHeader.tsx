interface SectionHeaderProps {
  title: string
}

export default function SectionHeader({ title }: SectionHeaderProps) {
  return (
    <div className="text-center mb-8">
      <h2 className="text-3xl font-bold text-foreground mb-4">{title}</h2>
      <div className="w-24 h-px bg-card-border mx-auto"></div>
    </div>
  )
}
