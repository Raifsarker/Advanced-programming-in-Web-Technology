import './App.css'
import DashboardHeader from './DashboardHeader'
import Home from './Home'
import Footer from './Footer'

function App() {
    return (
        <>
            <DashboardHeader
                title="Student Dashboard"
                tagline="Students, courses and grades at a glance"
                navItems={["Overview", "Students", "Courses", "Reports"]}
            ></DashboardHeader>
            <Home></Home>
            <Footer text="Practical React Lab 1"></Footer>
        </>
    )
}

export default App