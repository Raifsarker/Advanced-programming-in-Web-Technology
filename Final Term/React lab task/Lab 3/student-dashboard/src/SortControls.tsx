import { useContext } from 'react'
import './App.css'
import { StudentContext } from './StudentContext'
import type { SortMode } from './StudentData'

const options: { mode: SortMode, text: string }[] = [
    { mode: 'default', text: 'Default' },
    { mode: 'name', text: 'Name (A-Z)' },
    { mode: 'gpa', text: 'GPA (High to Low)' },
]

export default function SortControls() {
    const { sortMode, setSortMode } = useContext(StudentContext)

    return (
        <div className="sortRow">
            {
                options.map((o) => (
                    <button
                        key={o.mode}
                        className={sortMode === o.mode ? "sortBtn sortBtnOn" : "sortBtn"}
                        onClick={() => setSortMode(o.mode)}
                    >
                        {o.text}
                    </button>
                ))
            }
        </div>
    )
}