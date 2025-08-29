import React from 'react';
import ReactDOM from 'react-dom/client';
import {BrowserRouter, Routes, Route} from "react-router-dom";
import './index.css';
import HomePage from './landing_page/home/HomePage';
import Signup from "./landing_page/signup/Signup";
import AboutPage from "./landing_page/about/AboutPage";


import SupportPage from "./landing_page/support/SupportPage"
import Navbar from './landing_page/Navbar';
import Footer from './landing_page/Footer';
import NotFoundPage from './landing_page/NotFoundPage';
import Team from './landing_page/team/Team';
import Mentor from './landing_page/mentor/Mentor';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <BrowserRouter>
   <Navbar />
   <Routes>
    <Route path="/" element={<HomePage />}/>
     <Route path="/signup" element={<Signup />} />
    <Route path="/about" element={<AboutPage />}/>
    <Route path="/mentor" element={<Mentor />}/>
    
    
    <Route path="/support" element={<SupportPage />}/>
    <Route path="/team" element={<Team />} />
    <Route path="*" element={<NotFoundPage />}/>


   </Routes>
   <Footer />
  </BrowserRouter>
);


