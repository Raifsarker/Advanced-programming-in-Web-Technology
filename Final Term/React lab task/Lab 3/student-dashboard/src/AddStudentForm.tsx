import { useContext, useEffect, useState } from 'react'
import './App.css'
import { StudentContext } from './StudentContext'
import type { Student } from './StudentData'

type FormErrors = {
    name?: string,
    id?: string,
    major?: string,
    gpa?: string,
}

const palette = ['#0f766e', '#2563eb', '#7c3aed', '#d97706', '#dc2626', '#db2777', '#0d9488', '#ea580c']

export default function AddStudentForm() {
    const { students, addStudent } = useContext(StudentContext)

    const [name, setName] = useState<string>('')
    const [id, setId] = useState<string>('')
    const [major, setMajor] = useState<string>('')
    const [gpa, setGpa] = useState<string>('')
    const [courses, setCourses] = useState<string>('')
    const [errors, setErrors] = useState<FormErrors>({})
    const [notice, setNotice] = useState<string>('')

    // success message hides itself after 3 seconds
    useEffect(() => {
        if (notice === '') return
        const timer = setTimeout(() => setNotice(''), 3000)
        return () => clearTimeout(timer)
    }, [notice])

    function validate(): FormErrors {
        const found: FormErrors = {}

        if (name.trim() === '') {
            found.name = 'Full name is required.'
        }

        const cleanId = id.trim()
        if (cleanId === '') {
            found.id = 'Student ID is required.'
        } else if (!/^\d+$/.test(cleanId)) {
            found.id = 'Student ID must contain digits only.'
        } else if (students.some((s) => s.id === cleanId)) {
            found.id = 'This Student ID already exists.'
        }

        if (major.trim() === '') {
            found.major = 'Major is required.'
        }

        const gpaNumber = Number(gpa)
        if (gpa.trim() === '' || Number.isNaN(gpaNumber)) {
            found.gpa = 'GPA must be a number.'
        } else if (gpaNumber < 0 || gpaNumber > 4) {
            found.gpa = 'GPA must be between 0 and 4.0.'
        }

        return found
    }

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()

        const found = validate()
        setErrors(found)
        if (Object.keys(found).length > 0) {
            return
        }

        const cleanId = id.trim()
        const courseList = courses
            .split(',')
            .map((c) => c.trim())
            .filter((c) => c !== '')
            .map((c, index) => ({ courseName: c, color: palette[index % palette.length] }))

        const newStudent: Student = {
            name: name.trim(),
            id: cleanId,
            avatar: `https://i.pravatar.cc/150?u=${cleanId}`,
            gpa: Number(gpa),
            major: major.trim(),
            credits: 0,
            courses: courseList,
        }

        addStudent(newStudent)
        setNotice(`${newStudent.name} was added successfully!`)

        // reset the form
        setName('')
        setId('')
        setMajor('')
        setGpa('')
        setCourses('')
        setErrors({})
    }

    return (
        <section className="formBox">
            <h2 className="formTitle">Add New Student</h2>

            {notice !== '' && <div className="noticeBox">{notice}</div>}

            <form className="formGrid" onSubmit={handleSubmit} noValidate>
                <div className="formRow">
                    <label className="formLabel" htmlFor="stuName">Full Name</label>
                    <input
                        id="stuName"
                        className={errors.name ? "formInput formInputBad" : "formInput"}
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                    {errors.name && <span className="formError">{errors.name}</span>}
                </div>

                <div className="formRow">
                    <label className="formLabel" htmlFor="stuId">Student ID</label>
                    <input
                        id="stuId"
                        className={errors.id ? "formInput formInputBad" : "formInput"}
                        type="text"
                        value={id}
                        onChange={(e) => setId(e.target.value)}
                    />
                    {errors.id && <span className="formError">{errors.id}</span>}
                </div>

                <div className="formRow">
                    <label className="formLabel" htmlFor="stuMajor">Major</label>
                    <input
                        id="stuMajor"
                        className={errors.major ? "formInput formInputBad" : "formInput"}
                        type="text"
                        value={major}
                        onChange={(e) => setMajor(e.target.value)}
                    />
                    {errors.major && <span className="formError">{errors.major}</span>}
                </div>

                <div className="formRow">
                    <label className="formLabel" htmlFor="stuGpa">GPA (0 - 4.0)</label>
                    <input
                        id="stuGpa"
                        className={errors.gpa ? "formInput formInputBad" : "formInput"}
                        type="text"
                        value={gpa}
                        onChange={(e) => setGpa(e.target.value)}
                    />
                    {errors.gpa && <span className="formError">{errors.gpa}</span>}
                </div>

                <div className="formRow formWide">
                    <label className="formLabel" htmlFor="stuCourses">Courses (comma separated)</label>
                    <input
                        id="stuCourses"
                        className="formInput"
                        type="text"
                        placeholder="React, Databases, Networking"
                        value={courses}
                        onChange={(e) => setCourses(e.target.value)}
                    />
                </div>

                <button className="formBtn" type="submit">Add Student</button>
            </form>
        </section>
    )
}