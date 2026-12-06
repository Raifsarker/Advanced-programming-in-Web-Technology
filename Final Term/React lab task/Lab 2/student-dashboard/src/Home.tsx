import PropTypes from 'prop-types'
import './App.css'
import StatBadge from './StatBadge'
import StudentCard from './StudentCard'
import SearchBar from './SearchBar'
import SortControls from './SortControls'
import Spinner from './Spinner'
import type { Student } from './StudentData'
import type { SortMode } from './SortControls'

interface homeProp {
    students: Student[],
    loading: boolean,
    query: string,
    onQueryChange: (text: string) => void,
    sortMode: SortMode,
    onSortChange: (mode: SortMode) => void,
    favIds: string[],
    onToggleFav: (id: string, makeFav: boolean) => void,
}

export default function Home({ students, loading, query, onQueryChange, sortMode, onSortChange, favIds, onToggleFav }: homeProp) {

    if (loading) {
        return (
            <main className="homeWrap">
                <Spinner label="Loading students..."></Spinner>
            </main>
        )
    }

    const total = students.length
    const avgGpa = total === 0 ? 0 : students.reduce((sum, s) => sum + s.gpa, 0) / total
    const allCredits = students.reduce((sum, s) => sum + s.credits, 0)

    return (
        <main className="homeWrap">
            <section className="toolBar">
                <SearchBar value={query} onChange={onQueryChange}></SearchBar>
                <SortControls current={sortMode} onChange={onSortChange}></SortControls>
            </section>

            <section className="summaryBar">
                <StatBadge label="Total Students" value={total}></StatBadge>
                <StatBadge label="Average GPA" value={avgGpa.toFixed(2)}></StatBadge>
                <StatBadge label="Total Credits" value={allCredits}></StatBadge>
            </section>

            {
                total === 0 ? (
                    <p className="emptyNote">No students match your search.</p>
                ) : (
                    <section className="cardGrid">
                        {
                            students.map((s) => (
                                <StudentCard
                                    key={s.id}
                                    name={s.name}
                                    id={s.id}
                                    avatar={s.avatar}
                                    gpa={s.gpa}
                                    major={s.major}
                                    credits={s.credits}
                                    courses={s.courses}
                                    startFav={favIds.includes(s.id)}
                                    onToggleFav={onToggleFav}
                                ></StudentCard>
                            ))
                        }
                    </section>
                )
            }
        </main>
    )
}

Home.propTypes = {
    students: PropTypes.array.isRequired,
    loading: PropTypes.bool.isRequired,
    query: PropTypes.string.isRequired,
    onQueryChange: PropTypes.func.isRequired,
    sortMode: PropTypes.oneOf(['default', 'name', 'gpa']).isRequired,
    onSortChange: PropTypes.func.isRequired,
    favIds: PropTypes.arrayOf(PropTypes.string).isRequired,
    onToggleFav: PropTypes.func.isRequired,
}