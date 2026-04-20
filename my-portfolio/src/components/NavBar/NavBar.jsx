

// export default NavBar;

import { Link, useNavigate } from 'react-router-dom'

const NavBar = () => {
  const navigate = useNavigate();

  const handleDashboardClick = () => {
    // Check if password is already stored
    const storedPass = localStorage.getItem('adminPass');
    if (storedPass) {
      navigate('/dashboard');
      return;
    }

    // Otherwise, prompt for password
    const password = prompt('Enter password to access Dashboard:');
    if (password) {
      // Store password in localStorage for this session
      localStorage.setItem('adminPass', password);
      navigate('/dashboard');
    }
  };

  const navlinks = (
    <>
      <li><Link to="/" className="nav-link">Home</Link></li>
      <li><Link to="/about" className="nav-link">About</Link></li>
      <li><Link to="/skills" className="nav-link">Skills</Link></li>
      <li><Link to="/projects" className="nav-link">Projects</Link></li>
      <li><Link to="/contact" className="nav-link">Contact</Link></li>
    </>
  );

  return (
    <div className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-white/10 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-4 md:px-10 py-3 text-white">
        
        {/* Logo */}
        <Link to="/" className="text-2xl md:text-3xl font-bold tracking-wide">
          AN<span className="text-blue-500">A</span>M
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden lg:flex gap-8 text-lg font-medium">
          {navlinks}
        </ul>

        {/* Dashboard Button */}
        <button
          onClick={handleDashboardClick}
          className="hidden md:block px-5 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold shadow-md hover:opacity-90"
        >
          Dashboard
        </button>

        {/* Mobile Dropdown */}
        <div className="lg:hidden dropdown">
          <div
            tabIndex={0}
            role="button"
            className="btn btn-ghost text-white border border-white/20 hover:bg-white/10"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 6h16M4 12h8m-8 6h16"
              />
            </svg>
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content mt-3 z-[1] p-4 shadow-lg bg-slate-900/95 rounded-xl w-48 text-white space-y-2"
          >
            {navlinks}
          </ul>
        </div>
      </div>

      {/* Hover underline effect */}
      <style jsx>{`
        .nav-link {
          position: relative;
          padding-bottom: 4px;
          transition: color 0.3s ease;
        }
        .nav-link::after {
          content: "";
          position: absolute;
          left: 0;
          bottom: 0;
          width: 0%;
          height: 2px;
          background: linear-gradient(to right, #3b82f6, #9333ea);
          transition: width 0.3s ease;
        }
        .nav-link:hover::after {
          width: 100%;
        }
      `}</style>
    </div>
  );
};

export default NavBar;
