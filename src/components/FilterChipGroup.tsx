import './FilterChipGroup.css'

interface FilterChipGroupProps<T extends string> {
  label: string
  options: { key: T; label: string }[]
  value: T | null
  onChange: (value: T | null) => void
}

/** single-select chip group; clicking the active chip clears the filter */
export function FilterChipGroup<T extends string>({
  label,
  options,
  value,
  onChange,
}: FilterChipGroupProps<T>) {
  return (
    <div className="filter-bar__group">
      <span className="filter-bar__label">{label}</span>
      {options.map((option) => (
        <button
          key={option.key}
          type="button"
          className={'filter-chip' + (value === option.key ? ' filter-chip--active' : '')}
          aria-pressed={value === option.key}
          onClick={() => onChange(value === option.key ? null : option.key)}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}
