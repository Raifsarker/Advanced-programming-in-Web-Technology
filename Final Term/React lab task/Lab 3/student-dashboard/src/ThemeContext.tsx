import { createContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import PropTypes from 'prop-types'

export type Theme = 'light' | 'dark'

interface themeContextType {
    theme: Theme,
    toggleTheme: () => void,
}

export const ThemeContext = createContext<themeContextType>({
    theme: 'light',
    toggleTheme: () => { },
})

interface themeProviderProp {
    children: ReactNode,
}

function readSavedTheme(): Theme {
    try {
        return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'
    } catch {
        return 'light'
    }
}

export function ThemeProvider({ children }: themeProviderProp) {
    const [theme, setTheme] = useState<Theme>(readSavedTheme)

    // the css reads this attribute, so every component follows the theme
    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme)
        localStorage.setItem('theme', theme)
    }, [theme])

    function toggleTheme() {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
    }

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}

ThemeProvider.propTypes = {
    children: PropTypes.node.isRequired,
}