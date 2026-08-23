import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './auth/AuthContext'
import Login from './pages/Login'
import Signup from './pages/Signup'
import ProtectedRoute from './auth/ProtectedRoute'
import DashboardLayout from './layouts/DashboardLayout'
import Dashboard from './dashboard/pages/Dashboard'
import DsaPage from './pages/dashboard/DsaPage'
import JavaPage from './pages/dashboard/JavaPage'
import ReactPage from './pages/dashboard/ReactPage'
import HrPage from './pages/dashboard/HrPage'
import InterviewPage from './pages/dashboard/InterviewPage'
import QuizzesPage from './pages/dashboard/QuizzesPage'
import ResumePage from './pages/dashboard/ResumePage'
import ProgressPage from './pages/dashboard/ProgressPage'
import LeaderboardPage from './pages/dashboard/LeaderboardPage'
import SettingsPage from './pages/dashboard/SettingsPage'
import Navbar from './components/Navbar'
import Hero from './components/sections/Hero'
import TrustSection from './components/sections/TrustSection'
import Features from './components/sections/Features'
import AIMockInterview from './components/sections/AIMockInterview'
import ResumeAnalyzer from './components/sections/ResumeAnalyzer'
import IntelligenceFlow from './components/sections/IntelligenceFlow'
import Readiness from './components/sections/Readiness'
import HowItWorks from './components/sections/HowItWorks'
import Gamification from './components/sections/Gamification'
import FinalCTA from './components/sections/FinalCTA'
import Footer from './components/sections/Footer'
import './App.css'

function LandingPage() {
  return (
    <div className="app">
      <div className="app__bg">
        <div className="app__bg-blob app__bg-blob--1" />
        <div className="app__bg-blob app__bg-blob--2" />
        <div className="app__bg-blob app__bg-blob--3" />
        <div className="app__bg-grid" />
      </div>
      <div className="app__content">
        <Navbar />
        <Hero />
        <TrustSection />
        <Features />
        <AIMockInterview />
        <ResumeAnalyzer />
        <IntelligenceFlow />
        <Readiness />
        <HowItWorks />
        <Gamification />
        <FinalCTA />
        <Footer />
      </div>
    </div>
  )
}

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="dsa" element={<DsaPage />} />
          <Route path="java" element={<JavaPage />} />
          <Route path="react" element={<ReactPage />} />
          <Route path="hr" element={<HrPage />} />
          <Route path="interview" element={<InterviewPage />} />
          <Route path="quizzes" element={<QuizzesPage />} />
          <Route path="resume" element={<ResumePage />} />
          <Route path="progress" element={<ProgressPage />} />
          <Route path="leaderboard" element={<LeaderboardPage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}

export default App
