'use client'

interface Language {
  id: number
  name: string
  value: string
}

const languages: Language[] = [
  { id: 63, name: 'JavaScript', value: 'javascript' },
  { id: 71, name: 'Python', value: 'python' },
  { id: 62, name: 'Java', value: 'java' },
  { id: 54, name: 'C++', value: 'cpp' },
  { id: 74, name: 'TypeScript', value: 'typescript' },
  { id: 60, name: 'Go', value: 'go' },
  { id: 73, name: 'Rust', value: 'rust' },
]

interface LanguageSelectorProps {
  selectedLanguage: string
  onLanguageChange: (language: string, languageId: number) => void
}

export default function LanguageSelector({
  selectedLanguage,
  onLanguageChange,
}: LanguageSelectorProps) {
  return (
    <select
      value={selectedLanguage}
      onChange={(e) => {
        const lang = languages.find((l) => l.value === e.target.value)
        if (lang) {
          onLanguageChange(lang.value, lang.id)
        }
      }}
      className="bg-dark-panel border border-dark-border text-dark-text px-3 py-1.5 rounded text-sm focus:outline-none focus:border-dark-accent"
    >
      {languages.map((lang) => (
        <option key={lang.id} value={lang.value}>
          {lang.name}
        </option>
      ))}
    </select>
  )
}

export { languages }


