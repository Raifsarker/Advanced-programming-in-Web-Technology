import { useContext } from 'react'
import './App.css'
import StatBadge from './StatBadge'
import StudentCard from './StudentCard'
import SearchBar from './SearchBar'
import SortControls from './SortControls'
import Spinner from './Spinner'
import AddStudentForm from './AddStudentForm'
import { StudentContext } from './StudentContext'

export default function Home() {
    const { visible, loading } = useContext(StudentContext)

    if (loading) {
        return (
            <main className="homeWrap">
                <Spinner label="Loading students..."></Spinner>
            </main>
        )
    }

    const total = visible.length
    const avgGpa = total === 0 ? 0 : visible.reduce((sum, s) => sum + s.gpa, 0) / total
    const allCredits = visible.reduce((sum, s) => sum + s.credits, 0)

    return (
        <main className="homeWrap">
            <AddStudentForm></AddStudentForm>

            <section className="toolBar">
                <SearchBar></SearchBar>
                <SortControls></SortControls>
            </section>

            <section className="summaryBar">
                <StatBadge label="Total Students" value={total}></StatBadge>
                <StatBadge label="Average GPA" value={avgGpa.toFixed(2)}></StatBadge>
                <StatBadge label="Total Credits" value={allCredits}></StatBadge>
            </section>

            {
                total === 0 ? (
                    <p className="emptyNote">No students to show.</p>
                ) : (
                    <section className="cardGrid">
                        {
                            visible.map((s) => (
                                <StudentCard
                                    key={s.id}
                                    name={s.name}
                                    id={s.id}
                                    avatar={s.avatar}
                                    gpa={s.gpa}
                                    major={s.major}
                                    credits={s.credits}
                                    courses={s.courses}
                                ></StudentCard>
                            ))
                        }
                    </section>
                )
            }
        </main>
    )
}