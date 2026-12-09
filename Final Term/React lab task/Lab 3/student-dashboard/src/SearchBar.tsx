import { useContext } from 'react'
import './App.css'
import { StudentContext } from './StudentContext'

export default function SearchBar() {
    const { query, setQuery } = useContext(StudentContext)

    return (
        <input
            className="searchBox"
            type="text"
            placeholder="Search by name or major..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
        />
    )
}