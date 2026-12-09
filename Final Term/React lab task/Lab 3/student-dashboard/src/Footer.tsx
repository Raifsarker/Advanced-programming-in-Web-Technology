import PropTypes from 'prop-types'
import './App.css'

interface footerProp {
    text: string,
}

export default function Footer({ text }: footerProp) {
    return (
        <footer className="pageBottom">
            <span>{text}</span>
        </footer>
    )
}

Footer.propTypes = {
    text: PropTypes.string.isRequired,
}