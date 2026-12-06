import PropTypes from 'prop-types'
import './App.css'

interface dashboardHeaderProp {
    title: string,
    tagline: string,
    navItems: string[],
}

export default function DashboardHeader({ title, tagline, navItems }: dashboardHeaderProp) {
    return (
        <header className="dashTop">
            <h1 className="dashTitle">{title}</h1>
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