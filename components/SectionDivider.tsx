interface SectionDividerProps {
  className?: string;
}

export default function SectionDivider({ className }: SectionDividerProps) {
  return <div className={`divider-line ${className ?? ''}`} />;
}
