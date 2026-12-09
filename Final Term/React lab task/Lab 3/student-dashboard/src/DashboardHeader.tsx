import { useContext } from 'react'
import PropTypes from 'prop-types'
import './App.css'
import { ThemeContext } from './ThemeContext'
import { StudentContext } from './StudentContext'

interface dashboardHeaderProp {
    title: string,
    tagline: string,
    navItems: string[],
}

export default function DashboardHeader({ title, tagline, navItems }: dashboardHeaderProp) {
    const { theme, toggleTheme } = useContext(ThemeContext)
    const { favIds } = useContext(StudentContext)

    return (
        <header className="dashTop">
            <div className="dashTopRow">
                <h1 className="dashTitle">{title}</h1>
                <div className="dashTools">
                    <span className="favCounter">♥ {favIds.length} Favorites</span>
                    <button className="themeBtn" onClick={toggleTheme}>
                        {theme === 'light' ? "☾ Dark Mode" : "☀ Light Mode"}
                    </button>
                </div>
            </div>
            <p className="dashTagline">{tagline}</p>
            <nav className="dashLinks">
                {
                    navItems.map((item, index) => (
                        <a key={index} href="#">{item}</a>
                    ))
                }
            </nav>
        </header>
    )
}

DashboardHeader.propTypes = {
    title: PropTypes.string.isRequired,
    tagline: PropTypes.string.isRequired,
    navItems: PropTypes.arrayOf(PropTypes.string).isRequired,
}