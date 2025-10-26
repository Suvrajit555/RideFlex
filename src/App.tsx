// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import HomePage from './pages/HomePage';
// import VehiclesPage from './pages/VehiclesPage';
// import PricingPage from './pages/PricingPage';
// import ContactPage from './pages/ContactPage';
// import AboutPage from './pages/AboutPage';
// import LoginPage from './pages/LoginPage';
// import SignUpPage from './pages/SignUpPage';

// function App() {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<HomePage />} />
//         <Route path="/vehicles" element={<VehiclesPage />} />
//         <Route path="/pricing" element={<PricingPage />} />
//         <Route path="/contact" element={<ContactPage />} />
//         <Route path="/about" element={<AboutPage />} />
//         <Route path="/login" element={<LoginPage />} />
//         <Route path="/signup" element={<SignUpPage />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;


// src/App.js
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext'; // --- NEW IMPORT ---
import HomePage from './pages/HomePage';
import VehiclesPage from './pages/VehiclesPage';
import PricingPage from './pages/PricingPage';
import ContactPage from './pages/ContactPage';
import AboutPage from './pages/AboutPage';
import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import BookingDetailsPage from './pages/BookingDetails';

function App() {
  return (
    // --- WRAP WITH AUTHPROVIDER ---
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/vehicles" element={<VehiclesPage />} />
          <Route path="/bookings" element={<BookingDetailsPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
        </Routes>
      </Router>
    </AuthProvider>
    // Note: I removed an extra closing brace `}` that was at the end of your original file
  );
}

export default App;