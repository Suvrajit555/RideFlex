

// import { Link } from 'react-router-dom';
// import { Car, Menu, X, Moon, Sun } from 'lucide-react';
// import { useState, useEffect } from 'react';

// export default function Navbar() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   // --- Dark Mode Logic ---
//   const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');

//   // This effect runs when the 'theme' state changes
//   useEffect(() => {
//     const root = document.documentElement; // This is the <html> tag
//     if (theme === 'dark') {
//       root.classList.add('dark');
//     } else {
//       root.classList.remove('dark');
//     }
//     // Save the user's preference
//     localStorage.setItem('theme', theme);
//   }, [theme]);

//   const toggleTheme = () => {
//     setTheme(theme === 'dark' ? 'light' : 'dark');
//   };
//   // --- End Dark Mode Logic ---

//   const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

//   // Helper to close menu on link click
//   const closeMenu = () => setIsMenuOpen(false);

//   return (
//     <nav className="bg-white dark:bg-gray-900 shadow-md dark:shadow-lg dark:shadow-gray-800/20 sticky top-0 z-50 transition-colors">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           <Link to="/" className="flex items-center space-x-2" onClick={closeMenu}>
//             <Car className="h-8 w-8 text-blue-600 dark:text-blue-500" />
//             <span className="text-2xl font-bold text-gray-900 dark:text-white">
//               RideFlex
//             </span>
//           </Link>

//           {/* --- Desktop Nav Links --- */}
//           <div className="hidden md:flex items-center space-x-8">
//             <Link
//               to="/"
//               className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
//             >
//               Home
//             </Link>
//             <Link
//               to="/vehicles"
//               className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
//             >
//               Vehicles
//             </Link>
//             <Link
//               to="/pricing"
//               className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
//             >
//               Pricing
//             </Link>
//             <Link
//               to="/contact"
//               className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
//             >
//               Contact
//             </Link>
//             <Link
//               to="/about"
//               className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
//             >
//               About Us
//             </Link>
//           </div>

//           {/* --- Desktop Auth & Toggle --- */}
//           <div className="hidden md:flex items-center space-x-4">
//             {/* Dark Mode Toggle Button */}
//             <button
//               onClick={toggleTheme}
//               className="p-2 rounded-full text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
//               aria-label="Toggle dark mode"
//             >
//               {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
//             </button>

//             <Link
//               to="/login"
//               className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors"
//             >
//               Log In
//             </Link>
//             <Link
//               to="/signup"
//               className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors shadow-md"
//             >
//               Sign Up
//             </Link>
//           </div>

//           {/* --- Mobile Menu Button --- */}
//           <div className="md:hidden flex items-center space-x-2">
//             {/* Dark Mode Toggle for Mobile */}
//             <button
//               onClick={toggleTheme}
//               className="p-2 rounded-full text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
//               aria-label="Toggle dark mode"
//             >
//               {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
//             </button>

//             <button
//               onClick={toggleMenu}
//               className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
//               aria-label="Toggle menu"
//             >
//               {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* --- Mobile Menu Dropdown --- */}
//       {isMenuOpen && (
//         <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
//           <div className="px-4 pt-2 pb-4 space-y-2">
//             <Link
//               to="/"
//               className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400 rounded-md transition-colors"
//               onClick={closeMenu}
//             >
//               Home
//             </Link>
//             <Link
//               to="/vehicles"
//               className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400 rounded-md transition-colors"
//               onClick={closeMenu}
//             >
//               Vehicles
//             </Link>
//             <Link
//               to="/pricing"
//               className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400 rounded-md transition-colors"
//               onClick={closeMenu}
//             >
//               Pricing
//             </Link>
//             <Link
//               to="/contact"
//               className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400 rounded-md transition-colors"
//               onClick={closeMenu}
//             >
//               Contact
//             </Link>
//             <Link
//               to="/about"
//               className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400 rounded-md transition-colors"
//               onClick={closeMenu}
//             >
//               About Us
//             </Link>
//             <div className="pt-4 space-y-2 border-t border-gray-200 dark:border-gray-700">
//               <Link
//                 to="/login"
//                 className="block px-3 py-2 text-center text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400 rounded-md transition-colors"
//                 onClick={closeMenu}
//               >
//                 Log In
//               </Link>
//               <Link
//                 to="/signup"
//                 className="block px-3 py-2 bg-blue-600 text-white text-center rounded-md hover:bg-blue-700 transition-colors"
//                 onClick={closeMenu}
//               >
//                 Sign Up
//               </Link>
//             </div>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// }




import { Link, useNavigate } from 'react-router-dom';
import { Car, Menu, X, Moon, Sun, LogOut } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [user, setUser] = useState<any>(null); // Store logged-in user
  const navigate = useNavigate();

  // Check for logged-in user on mount
  useEffect(() => {
    const loggedInUser = localStorage.getItem('loggedInUser');
    if (loggedInUser) setUser(JSON.parse(loggedInUser));
  }, []);

  // Dark mode effect
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark');

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const closeMenu = () => setIsMenuOpen(false);

  const handleLogout = () => {
    localStorage.removeItem('loggedInUser');
    setUser(null);
    navigate('/login');
  };

  return (
    <nav className="bg-white dark:bg-gray-900 shadow-md dark:shadow-lg dark:shadow-gray-800/20 sticky top-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2" onClick={closeMenu}>
            <Car className="h-8 w-8 text-blue-600 dark:text-blue-500" />
            <span className="text-2xl font-bold text-gray-900 dark:text-white">RideFlex</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">Home</Link>
            <Link to="/vehicles" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">Vehicles</Link>
            <Link to="/pricing" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">Pricing</Link>
            <Link to="/bookings" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">MyBookings</Link>
            <Link to="/contact" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">Contact</Link>
            <Link to="/about" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">About Us</Link>
          </div>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center space-x-4">
            <button onClick={toggleTheme} className="p-2 rounded-full text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {user ? (
              <button onClick={handleLogout} className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 font-medium transition-colors flex items-center space-x-2">
                <LogOut size={16} /> <span>Logout</span>
              </button>
            ) : (
              <>
                <Link to="/login" className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 font-medium transition-colors">Log In</Link>
                <Link to="/signup" className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors shadow-md">Sign Up</Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center space-x-2">
            <button onClick={toggleTheme} className="p-2 rounded-full text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button onClick={toggleMenu} className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
          <div className="px-4 pt-2 pb-4 space-y-2">
            <Link to="/" className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400 rounded-md transition-colors" onClick={closeMenu}>Home</Link>
            <Link to="/vehicles" className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400 rounded-md transition-colors" onClick={closeMenu}>Vehicles</Link>
            <Link to="/pricing" className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400 rounded-md transition-colors" onClick={closeMenu}>Pricing</Link>
            <Link to="/contact" className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400 rounded-md transition-colors" onClick={closeMenu}>Contact</Link>
            <Link to="/about" className="block px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400 rounded-md transition-colors" onClick={closeMenu}>About Us</Link>

            <div className="pt-4 space-y-2 border-t border-gray-200 dark:border-gray-700">
              {user ? (
                <button onClick={() => { handleLogout(); closeMenu(); }} className="w-full px-3 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors flex items-center justify-center space-x-2">
                  <LogOut size={16} /> <span>Logout</span>
                </button>
              ) : (
                <>
                  <Link to="/login" className="block px-3 py-2 text-center text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-blue-600 dark:hover:text-blue-400 rounded-md transition-colors" onClick={closeMenu}>Log In</Link>
                  <Link to="/signup" className="block px-3 py-2 bg-blue-600 text-white text-center rounded-md hover:bg-blue-700 transition-colors" onClick={closeMenu}>Sign Up</Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
