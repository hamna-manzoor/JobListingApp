import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from '../src/pages/HomePage';
import JobsPage from '../src/pages/JobsPage';
import PostJobPage from '../src/pages/PostJobPage';
import Navbar from '../src/components/Navbar';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/jobs" element={<JobsPage />} />
        <Route path="/post-job" element={<PostJobPage />} />
      </Routes>
    </Router>
  );
}

export default App;
