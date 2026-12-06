import PropTypes from 'prop-types'
import './App.css'

interface statBadgeProp {
    label: string,
    value: string | number,
}

export default function StatBadge({ label, value }: statBadgeProp) {
    return (
        <div className="badgeBox">
            <span className="badgeName">{label}</span>
            <span className="badgeNumber">{value}</span>
        </div>
    )
}

StatBadge.propTypes = {
    label: PropTypes.string.isRequired,
    value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
}