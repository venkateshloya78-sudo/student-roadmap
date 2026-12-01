import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

import Landing from './pages/Landing'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Careers from './pages/Careers'
import CareerDetail from './pages/CareerDetail'
import Roadmap from './pages/Roadmap'
import RoadmapsList from './pages/RoadmapsList'
import Profile from './pages/Profile'
import SkillDoc from './pages/SkillDoc'
import ResourceLearn from './pages/ResourceLearn'
import Assistant from './pages/Assistant'
import { isLoggedIn } from './lib/auth'
import ErrorBoundary, { SectionErrorBoundary } from './components/Common/ErrorBoundary'


import CourseCatalog from './pages/CourseCatalog'
import CourseHome from './pages/CourseHome'
import LessonPage from './pages/LessonPage'
import ModuleQuiz from './pages/ModuleQuiz'
import CourseComplete from './pages/CourseComplete'

import ResumeDashboard from './pages/ResumeDashboard'
import ResumeBuilder from './pages/ResumeBuilder'

import GovtJobsDashboard from './pages/GovtJobsDashboard'
import GovtJobDetail from './pages/GovtJobDetail'
import GovtJobRecommendations from './pages/GovtJobRecommendations'
import GovtExamPrepPage from './pages/GovtExamPrepPage'
import GovtApplicationTracker from './pages/GovtApplicationTracker'
import GovtPrepClassesAndNotes from './pages/GovtPrepClassesAndNotes'

import AssignmentsDashboard from './pages/AssignmentsDashboard'
import AssignmentWorkspace from './pages/AssignmentWorkspace'
import StudyPlanner from './pages/StudyPlanner'

import StudyHubDashboard from './pages/StudyHubDashboard'
import StudyHubLevelCatalog from './pages/StudyHubLevelCatalog'
import StudyHubSubjectDetail from './pages/StudyHubSubjectDetail'
import StudyHubPapersPage from './pages/StudyHubPapersPage'

const queryClient = new QueryClient({
  defaultOptions: { queries: { retry: 1, staleTime: 30_000 } },
})

function PrivateRoute({ children }: { children: React.ReactNode }) {
  return isLoggedIn() ? (
    <SectionErrorBoundary title="This page">{children}</SectionErrorBoundary>
  ) : (
    <Navigate to="/login" replace />
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected */}
          <Route path="/dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="/careers" element={<PrivateRoute><Careers /></PrivateRoute>} />
          <Route path="/careers/:slug" element={<PrivateRoute><CareerDetail /></PrivateRoute>} />
          
          {/* Government Jobs & Exam Guidance Routes */}
          <Route path="/govt-jobs" element={<PrivateRoute><GovtJobsDashboard /></PrivateRoute>} />
          <Route path="/govt-jobs/classes" element={<PrivateRoute><GovtPrepClassesAndNotes /></PrivateRoute>} />
          <Route path="/govt-jobs/notes" element={<PrivateRoute><GovtPrepClassesAndNotes /></PrivateRoute>} />
          <Route path="/govt-jobs/learn" element={<PrivateRoute><GovtPrepClassesAndNotes /></PrivateRoute>} />
          <Route path="/govt-jobs/recommendations" element={<PrivateRoute><GovtJobRecommendations /></PrivateRoute>} />
          <Route path="/govt-jobs/tracker" element={<PrivateRoute><GovtApplicationTracker /></PrivateRoute>} />
          <Route path="/govt-jobs/:slug" element={<PrivateRoute><GovtJobDetail /></PrivateRoute>} />
          <Route path="/govt-jobs/:slug/prep" element={<PrivateRoute><GovtExamPrepPage /></PrivateRoute>} />

          <Route path="/roadmaps" element={<PrivateRoute><RoadmapsList /></PrivateRoute>} />
          <Route path="/roadmaps/:id" element={<PrivateRoute><Roadmap /></PrivateRoute>} />
          <Route path="/skills/:slug" element={<PrivateRoute><SkillDoc /></PrivateRoute>} />
          <Route path="/learn/:resourceId" element={<PrivateRoute><ResourceLearn /></PrivateRoute>} />
          
          {/* Courses Routes */}
          <Route path="/courses" element={<PrivateRoute><CourseCatalog /></PrivateRoute>} />
          <Route path="/courses/:slug" element={<PrivateRoute><CourseHome /></PrivateRoute>} />
          <Route path="/courses/:slug/lessons/:lessonId" element={<PrivateRoute><LessonPage /></PrivateRoute>} />
          <Route path="/courses/:slug/modules/:moduleNum/quiz" element={<PrivateRoute><ModuleQuiz /></PrivateRoute>} />
          <Route path="/courses/:slug/complete" element={<PrivateRoute><CourseComplete /></PrivateRoute>} />

          {/* Resume Builder Routes */}
          <Route path="/resumes" element={<PrivateRoute><ResumeDashboard /></PrivateRoute>} />
          <Route path="/resumes/new" element={<PrivateRoute><ResumeBuilder /></PrivateRoute>} />
          <Route path="/resumes/:id" element={<PrivateRoute><ResumeBuilder /></PrivateRoute>} />

          {/* Assignments & Practice Routes */}
          <Route path="/assignments" element={<PrivateRoute><AssignmentsDashboard /></PrivateRoute>} />
          <Route path="/assignments/:id" element={<PrivateRoute><AssignmentWorkspace /></PrivateRoute>} />

          {/* Smart Student Study Planner & Reminder Routes */}
          <Route path="/study-planner" element={<PrivateRoute><StudyPlanner /></PrivateRoute>} />

          {/* Study Hub – All-in-One Learning Center Routes */}
          <Route path="/study-hub" element={<PrivateRoute><StudyHubDashboard /></PrivateRoute>} />
          <Route path="/study-hub/papers" element={<PrivateRoute><StudyHubPapersPage /></PrivateRoute>} />
          <Route path="/study-hub/:educationLevel" element={<PrivateRoute><StudyHubLevelCatalog /></PrivateRoute>} />
          <Route path="/study-hub/:educationLevel/:subjectSlug" element={<PrivateRoute><StudyHubSubjectDetail /></PrivateRoute>} />

          <Route path="/assistant" element={<PrivateRoute><Assistant /></PrivateRoute>} />
          <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        </BrowserRouter>
      </QueryClientProvider>
    </ErrorBoundary>
  )
}
