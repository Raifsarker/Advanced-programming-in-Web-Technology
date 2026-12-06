import PropTypes from 'prop-types'
import './App.css'

export type SortMode = 'default' | 'name' | 'gpa'

interface sortControlsProp {
    current: SortMode,
    onChange: (mode: SortMode) => void,
}

const options: { mode: SortMode, text: string }[] = [
    { mode: 'default', text: 'Default' },
    { mode: 'name', text: 'Name (A-Z)' },
    { mode: 'gpa', text: 'GPA (High to Low)' },
]

export default function SortControls({ current, onChange }: sortControlsProp) {
    return (
        <div className="sortRow">
            {
                options.map((o) => (
                    <button
                        key={o.mode}
                        className={current === o.mode ? "sortBtn sortBtnOn" : "sortBtn"}
                        onClick={() => onChange(o.mode)}
                    >
                        {o.text}
                    </button>
                ))
            }
        </div>
    )
}

SortControls.propTypes = {
    current: PropTypes.oneOf(['default', 'name', 'gpa']).isRequired,
    onChange: PropTypes.func.isRequired,
}