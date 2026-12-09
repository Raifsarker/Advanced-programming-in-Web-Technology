import { useContext } from 'react'
import PropTypes from 'prop-types'
import './App.css'
import CourseTag from './CourseTag'
import StatBadge from './StatBadge'
import { StudentContext } from './StudentContext'
import type { Course } from './StudentData'

interface studentCardProp {
    name: string,
    id: string,
    avatar: string,
    gpa: number,
    major: string,
    credits: number,
    courses: Course[],
}

export default function StudentCard({ name, id, avatar, gpa, major, credits, courses }: studentCardProp) {
    const { favIds, toggleFav, removeStudent } = useContext(StudentContext)
    const isFav = favIds.includes(id)

    return (
        <div className="stuBox">
            <button
                className={isFav ? "favBtn favBtnOn" : "favBtn"}
                onClick={() => toggleFav(id)}
                title="Toggle favorite"
            >
                {isFav ? "♥" : "♡"}
            </button>

            <img className="stuPhoto" src={avatar} alt={name} />
            <h3 className="stuName">{name}</h3>
            <p className="stuId">Student ID: {id}</p>
            <p className="stuMajor">{major}</p>

            <div className="stuStats">
                <StatBadge label="GPA" value={gpa.toFixed(2)}></StatBadge>
                <StatBadge label="Credits" value={credits}></StatBadge>
            </div>

            <div className="stuCourses">
                {
                    courses.map((c, index) => (
                        <CourseTag key={index} courseName={c.courseName} color={c.color}></CourseTag>
                    ))
                }
            </div>

            <button className="removeBtn" onClick={() => removeStudent(id)}>
                Remove Student
            </button>
        </div>
    )
}

StudentCard.propTypes = {
    name: PropTypes.string.isRequired,
    id: PropTypes.string.isRequired,
    avatar: PropTypes.string.isRequired,
    gpa: PropTypes.number.isRequired,
    major: PropTypes.string.isRequired,
    credits: PropTypes.number.isRequired,
    courses: PropTypes.arrayOf(
        PropTypes.shape({
            courseName: PropTypes.string.isRequired,
            color: PropTypes.string.isRequired,
        })
    ).isRequired,
}