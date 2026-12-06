import PropTypes from 'prop-types'
import './App.css'

interface dashboardHeaderProp {
    title: string,
    tagline: string,
    navItems: string[],
    favCount: number,
}

export default function DashboardHeader({ title, tagline, navItems, favCount }: dashboardHeaderProp) {
    return (
        <header className="dashTop">
            <div className="dashTopRow">
                <h1 className="dashTitle">{title}</h1>
                <span className="favCounter">♥ {favCount} Favorites</span>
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
    favCount: PropTypes.number.isRequired,
}