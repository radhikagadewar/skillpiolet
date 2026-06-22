import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ResumeAnalyzer from "./pages/ResumeAnalyzer";
import JobMatcher from "./pages/JobMatcher";
import CareerRoadmap from "./pages/CareerRoadmap";
import MockInterview from "./pages/MockInterview";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Home */}
        <Route path="/" element={<Home />} />

        {/* Authentication */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Resume Analyzer */}
        <Route path="/resume" element={<ResumeAnalyzer />} />

        {/* Job Matcher */}
        <Route path="/job-match" element={<JobMatcher />} />

        {/* Career Roadmap */}
        <Route path="/roadmap" element={<CareerRoadmap />} />

        {/* Mock Interview */}
        <Route path="/interview" element={<MockInterview />} />

      </Routes>
      
    </BrowserRouter>
  );
}

export default App;