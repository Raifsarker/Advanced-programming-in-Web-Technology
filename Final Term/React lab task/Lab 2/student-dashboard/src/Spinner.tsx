import PropTypes from 'prop-types'
import './App.css'

interface spinnerProp {
    label: string,
}

export default function Spinner({ label }: spinnerProp) {
    return (
        <div className="spinWrap">
            <div className="spinRing"></div>
            <p className="spinText">{label}</p>
        </div>
    )
}

Spinner.propTypes = {
    label: PropTypes.string.isRequired,
}