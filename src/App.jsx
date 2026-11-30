import { useState } from 'react'
import Home from "./Home";
import Login from "./pages/login/Login"
import Register from "./pages/register/Register"
import PrivacyPolicy from"./pages/PrivacyPolicy"
import TermsCondition from "./pages/TermsCondition"
import HelpCenter from "./pages/HelpCenter"
import About from "./pages/About"
import Contact from "./pages/Contact"
import NotFound from './pages/NotFound';
import ForgotPassword from './pages/forgotPassword/ForgetPassword';
import ResetPassword from './pages/resetPassword/ResetPassword';
import EmailVerification from './pages/emailverification/EmailVerification';
import StudentDashboard from './pages/studentDashboard/StudentDashboard';
import './App.css'
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/privacypolicy" element={<PrivacyPolicy />} />
      <Route path="/terms" element={<TermsCondition />} />
      <Route path="helpCenter" element={<HelpCenter />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path='*' element={<NotFound />} />
      <Route path="/forgotpassword" element={<ForgotPassword />} />
      <Route path="/resetpassword" element={<ResetPassword />} />
      <Route path="/emailverification" element={<EmailVerification />} />
      <Route path="/studentdashboard" element={< StudentDashboard /> } />
    </Routes>
  )
}

export default App;
