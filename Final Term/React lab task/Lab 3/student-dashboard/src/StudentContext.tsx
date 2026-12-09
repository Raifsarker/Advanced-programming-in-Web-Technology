import { createContext, useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import PropTypes from 'prop-types'
import { studentData } from './StudentData'
import type { Student, SortMode } from './StudentData'

interface studentContextType {
    students: Student[],
    visible: Student[],
    loading: boolean,
    query: string,
    setQuery: (text: string) => void,
    sortMode: SortMode,
    setSortMode: (mode: SortMode) => void,
    favIds: string[],
    toggleFav: (id: string) => void,
    addStudent: (s: Student) => void,
    removeStudent: (id: string) => void,
}

export const StudentContext = createContext<studentContextType>({
    students: [],
    visible: [],
    loading: true,
    query: '',
    setQuery: () => { },
    sortMode: 'default',
    setSortMode: () => { },
    favIds: [],
    toggleFav: () => { },
    addStudent: () => { },
    removeStudent: () => { },
})

interface studentProviderProp {
    children: ReactNode,
}

function readSaved<T>(key: string): T | null {
    try {
        const raw = localStorage.getItem(key)
        return raw ? (JSON.parse(raw) as T) : null
    } catch {
        return null
    }
}

export function StudentProvider({ children }: studentProviderProp) {
    // rehydrate from localStorage on first load
    const [students, setStudents] = useState<Student[]>(() => readSaved<Student[]>('students') ?? [])
    const [loading, setLoading] = useState<boolean>(() => readSaved<Student[]>('students') === null)
    const [query, setQuery] = useState<string>('')
    const [sortMode, setSortMode] = useState<SortMode>('default')
    const [favIds, setFavIds] = useState<string[]>(() => readSaved<string[]>('favIds') ?? [])

    // simulated api call, only when nothing was saved before
    useEffect(() => {
        if (!loading) return
        const timer = setTimeout(() => {
            setStudents(studentData)
            setLoading(false)
        }, 1500)
        return () => clearTimeout(timer)
    }, [loading])

    // persist the student list and the favorites
    useEffect(() => {
        if (!loading) {
            localStorage.setItem('students', JSON.stringify(students))
        }
    }, [students, loading])

    useEffect(() => {
        localStorage.setItem('favIds', JSON.stringify(favIds))
    }, [favIds])

    // filter first, then sort a copy
    const text = query.trim().toLowerCase()
    const visible = students.filter((s) =>
        s.name.toLowerCase().includes(text) || s.major.toLowerCase().includes(text)
    )
    if (sortMode === 'name') {
        visible.sort((a, b) => a.name.localeCompare(b.name))
    } else if (sortMode === 'gpa') {
        visible.sort((a, b) => b.gpa - a.gpa)
    }

    // browser tab title follows the number of students shown
    useEffect(() => {
        const word = visible.length === 1 ? 'Student' : 'Students'
        document.title = `Dashboard — ${visible.length} ${word}`
    }, [visible.length])

    function toggleFav(id: string) {
        setFavIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))
    }

    function addStudent(s: Student) {
        setStudents((prev) => [...prev, s])
    }

    function removeStudent(id: string) {
        setStudents((prev) => prev.filter((s) => s.id !== id))
        setFavIds((prev) => prev.filter((x) => x !== id))
    }

    return (
        <StudentContext.Provider
            value={{
                students,
                visible,
                loading,
                query,
                setQuery,
                sortMode,
                setSortMode,
                favIds,
                toggleFav,
                addStudent,
                removeStudent,
            }}
        >
            {children}
        </StudentContext.Provider>
    )
}

StudentProvider.propTypes = {
    children: PropTypes.node.isRequired,
}