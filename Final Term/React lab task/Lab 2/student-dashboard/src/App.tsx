import { useEffect, useState } from 'react'
import './App.css'
import DashboardHeader from './DashboardHeader'
import Home from './Home'
import Footer from './Footer'
import { studentData } from './StudentData'
import type { Student } from './StudentData'
import type { SortMode } from './SortControls'

function App() {
    const [students, setStudents] = useState<Student[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [query, setQuery] = useState<string>("")
    const [sortMode, setSortMode] = useState<SortMode>("default")
    const [favIds, setFavIds] = useState<string[]>([])

    // simulated api call: data arrives after 1.5 seconds
    useEffect(() => {
        const timer = setTimeout(() => {
            setStudents(studentData)
            setLoading(false)
        }, 1500)

        return () => clearTimeout(timer)
    }, [])

    // filter first, then sort a copy
    const text = query.trim().toLowerCase()
    const filtered = students.filter((s) =>
        s.name.toLowerCase().includes(text) || s.major.toLowerCase().includes(text)
    )

    const visible = [...filtered]
    if (sortMode === "name") {
        visible.sort((a, b) => a.name.localeCompare(b.name))
    } else if (sortMode === "gpa") {
        visible.sort((a, b) => b.gpa - a.gpa)
    }

    // browser tab title follows the number of students shown
    useEffect(() => {
        const word = visible.length === 1 ? "Student" : "Students"
        document.title = `Dashboard — ${visible.length} ${word}`
    }, [visible.length])

    function toggleFav(id: string, makeFav: boolean) {
        setFavIds((prev) => {
            if (makeFav) {
                return prev.includes(id) ? prev : [...prev, id]
            }
            return prev.filter((x) => x !== id)
        })
    }

    return (
        <>
            <DashboardHeader
                title="Student Dashboard"
                tagline="Students, courses and grades at a glance"
                navItems={["Overview", "Students", "Courses", "Reports"]}
                favCount={favIds.length}
            ></DashboardHeader>
            <Home
                students={visible}
                loading={loading}
                query={query}
                onQueryChange={setQuery}
                sortMode={sortMode}
                onSortChange={setSortMode}
                favIds={favIds}
                onToggleFav={toggleFav}
            ></Home>
            <Footer text="Practical React Lab 2"></Footer>
        </>
    )
}

export default App