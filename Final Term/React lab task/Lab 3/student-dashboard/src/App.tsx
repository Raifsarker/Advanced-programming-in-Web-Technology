import './App.css'
import DashboardHeader from './DashboardHeader'
import Home from './Home'
import Footer from './Footer'
import { ThemeProvider } from './ThemeContext'
import { StudentProvider } from './StudentContext'

function App() {
    return (
        <ThemeProvider>
            <StudentProvider>
                <DashboardHeader
                    title="Student Dashboard"
                    tagline="Students, courses and grades at a glance"
                    navItems={["Overview", "Students", "Courses", "Reports"]}
                ></DashboardHeader>
                <Home></Home>
                <Footer text="Practical React Lab 3"></Footer>
            </StudentProvider>
        </ThemeProvider>
    )
}

export default App