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
export type SortMode = 'default' | 'name' | 'gpa'

export const studentData: Student[] = [
    {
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
    },
    {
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
    },
    {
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
    },
    {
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
    },
    {
        name: "Sabbir Hossain",
        id: "2412077",
        avatar: "https://i.pravatar.cc/150?img=52",
        gpa: 2.95,
        major: "Computer Science",
        credits: 48,
        courses: [
            { courseName: "Algorithms", color: "#2563eb" },
            { courseName: "Databases", color: "#16a34a" },
        ],
    },
    {
        name: "Farzana Rahman",
        id: "2412345",
        avatar: "https://i.pravatar.cc/150?img=5",
        gpa: 3.92,
        major: "Data Science",
        credits: 60,
        courses: [
            { courseName: "Machine Learning", color: "#db2777" },
            { courseName: "Statistics", color: "#7c3aed" },
        ],
    },
]