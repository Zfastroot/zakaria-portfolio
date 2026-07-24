import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../hooks/useTheme.js'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
      aria-pressed={isDark}
      title={`Switch to ${isDark ? 'light' : 'dark'} theme`}
    >
      {isDark ? <Moon aria-hidden="true" size={15} /> : <Sun aria-hidden="true" size={15} />}
      <span>{isDark ? 'Dark' : 'Light'}</span>
      <span className="theme-toggle__switch" aria-hidden="true" />
    </button>
  )
}
