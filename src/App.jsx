import './App.css'
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Transcription from './pages/Transcription'
import Home from './pages/Home';
import Agent from './pages/agent';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import InfoSidebar from './components/InfoSidebar';
import Login from './pages/Login'; 

function Layout({ children }) {
  const location = useLocation();
  const hideLayout = location.pathname === "/login"; 

  return (
    <>
       {!hideLayout && <Navbar />}
      <div
        className={`flex ${hideLayout ? "justify-center items-center min-h-screen" : "pt-14"}`}
      >
        {!hideLayout && <Sidebar />}
        {!hideLayout && <InfoSidebar />}
        {children}
      </div>
    </>
  );
}

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/login" element={<Login />} /> 
          <Route path="/" element={<Home />} />
          <Route path="/agent" element={<Agent />} />
          <Route path="/transcription" element={<Transcription />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
