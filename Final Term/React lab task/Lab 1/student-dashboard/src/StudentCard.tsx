import PropTypes from 'prop-types'
import './App.css'
import CourseTag from './CourseTag'
import StatBadge from './StatBadge'
import type { Course } from './Home'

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
    return (
        <div className="stuBox">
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