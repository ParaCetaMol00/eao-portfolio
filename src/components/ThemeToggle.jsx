import { useTheme } from '../context/ThemeContext.jsx';

export default function ThemeToggle() {
  const { isLight, toggle } = useTheme();
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      title="Toggle light/dark mode"
      aria-label="Toggle light/dark mode"
    >
      {isLight ? '🌙' : '☀️'}
    </button>
  );
}
