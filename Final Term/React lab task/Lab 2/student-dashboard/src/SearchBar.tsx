import PropTypes from 'prop-types'
import './App.css'

interface searchBarProp {
    value: string,
    onChange: (text: string) => void,
}

export default function SearchBar({ value, onChange }: searchBarProp) {
    return (
        <input
            className="searchBox"
            type="text"
            placeholder="Search by name or major..."
            value={value}
            onChange={(e) => onChange(e.target.value)}
        />
    )
}

SearchBar.propTypes = {
    value: PropTypes.string.isRequired,
    onChange: PropTypes.func.isRequired,
}