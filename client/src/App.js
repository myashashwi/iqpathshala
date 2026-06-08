import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import Navbar           from "./components/layout/Navbar";
import Footer           from "./components/layout/Footer";
import ProtectedRoute   from "./components/layout/ProtectedRoute";
import Home             from "./pages/Home";
import Learn            from "./pages/Learn";
import Lesson           from "./pages/Lesson";
import Quiz             from "./pages/Quiz";
import Tutors           from "./pages/Tutors";
import BookTutor        from "./pages/BookTutor";
import TutorApply       from "./pages/TutorApply";
import Kids             from "./pages/Kids";
import Library          from "./pages/Library";
import StudyMaterial    from "./pages/StudyMaterial";
import English          from "./pages/English";
import Compare          from "./pages/Compare";
import Payment          from "./pages/Payment";
import Dashboard        from "./pages/Dashboard";
import ParentDashboard  from "./pages/ParentDashboard";
import Login            from "./pages/Login";
import NotFound         from "./pages/NotFound";
import Signup           from "./pages/Signup";
import TutorRequest     from "./pages/TutorRequest";
import TutorDashboard   from "./pages/TutorDashboard";
import GlobalComparison from "./pages/GlobalComparison";
import AITutor         from "./pages/AITutor";

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Toaster position="top-center" toastOptions={{ duration: 3000 }} />
        <Navbar />
        <Routes>
          <Route path="/"                   element={<Home />} />
          <Route path="/learn"              element={<Learn />} />
          <Route path="/lesson"             element={<Lesson />} />
          <Route path="/quiz"               element={<Quiz />} />
          <Route path="/tutors"             element={<Tutors />} />
          <Route path="/book-tutor"         element={<BookTutor />} />
          <Route path="/tutor-request"      element={<TutorRequest />} />
          <Route path="/tutor-apply"        element={<TutorApply />} />
          <Route path="/kids"               element={<Kids />} />
          <Route path="/library"            element={<Library />} />
          <Route path="/study-material"     element={<StudyMaterial />} />
          <Route path="/english"            element={<English />} />
          <Route path="/compare"            element={<Compare />} />
          <Route path="/global-comparison"  element={<GlobalComparison />} />
          <Route path="/payment"            element={<Payment />} />
          <Route path="/login"              element={<Login />} />
          <Route path="/signup"             element={<Signup />} />
          <Route path="/dashboard"          element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/parent-dashboard"   element={<ProtectedRoute><ParentDashboard /></ProtectedRoute>} />
          <Route path="/tutor-dashboard"    element={<ProtectedRoute><TutorDashboard /></ProtectedRoute>} />
          <Route path="/ai-tutor"           element={<AITutor />} />
          <Route path="*"                   element={<NotFound />} />
        </Routes>
        <Footer />
      </Router>
    </AuthProvider>
  );
}
