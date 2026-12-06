import './App.css'
import StatBadge from './StatBadge'
import StudentCard from './StudentCard'

export type Course = {
    courseName: string,
    color: string,
}

export type Student = {
    name: string,
    id: string,
    avatar: string,
    gpa: number,
    major: string,
    credits: number,
    courses: Course[],
}

const s1: Student = {
    name: "Raihan Kabir",
    id: "2210451",
    avatar: "https://i.pravatar.cc/150?img=11",
    gpa: 3.85,
    major: "Computer Science",
    credits: 102,
    courses: [
        { courseName: "React", color: "#0f766e" },
        { courseName: "Operating Systems", color: "#2563eb" },
        { courseName: "AI", color: "#7c3aed" },
    ],
}

const s2: Student = {
    name: "Nusrat Jahan",
    id: "2210872",
    avatar: "https://i.pravatar.cc/150?img=45",
    gpa: 3.6,
    major: "Software Engineering",
    credits: 90,
    courses: [
        { courseName: "Web Tech", color: "#d97706" },
        { courseName: "Software Testing", color: "#dc2626" },
    ],
}

const s3: Student = {
    name: "Tanvir Ahmed",
    id: "2311034",
    avatar: "https://i.pravatar.cc/150?img=33",
    gpa: 3.15,
    major: "Data Science",
    credits: 66,
    courses: [
        { courseName: "Statistics", color: "#7c3aed" },
        { courseName: "Python", color: "#2563eb" },
        { courseName: "Data Mining", color: "#db2777" },
    ],
}

const s4: Student = {
    name: "Mim Akter",
    id: "2311290",
    avatar: "https://i.pravatar.cc/150?img=26",
    gpa: 3.45,
    major: "Information Systems",
    credits: 54,
    courses: [
        { courseName: "UI/UX", color: "#0d9488" },
        { courseName: "Networking", color: "#ea580c" },
    ],
}

export default function Home() {
    const studentList: Student[] = [s1, s2, s3, s4]

    const total = studentList.length
    const avgGpa = studentList.reduce((sum, s) => sum + s.gpa, 0) / total
    const allCredits = studentList.reduce((sum, s) => sum + s.credits, 0)

    return (
        <main className="homeWrap">
            <section className="summaryBar">
                <StatBadge label="Total Students" value={total}></StatBadge>
                <StatBadge label="Average GPA" value={avgGpa.toFixed(2)}></StatBadge>
                <StatBadge label="Total Credits" value={allCredits}></StatBadge>
            </section>

            <section className="cardGrid">
                {
                    studentList.map((s) => (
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
        </main>
    )
}