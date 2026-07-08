import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { PawPrint, Menu, X, User as UserIcon, LogOut, LayoutDashboard } from 'lucide-react';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsOpen(false);
  };

  const navLinkClass = ({ isActive }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-primary-50 text-primary-700 shadow-sm'
        : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
    }`;

  const mobileNavLinkClass = ({ isActive }) =>
    `block px-3 py-2 rounded-lg text-base font-medium transition-all duration-200 ${
      isActive
        ? 'bg-primary-50 text-primary-700 font-semibold'
        : 'text-gray-600 hover:text-primary-600 hover:bg-gray-50'
    }`;

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 text-primary-600 font-bold text-xl group" id="logo-link">
              <PawPrint className="h-7 w-7 text-primary-600 transition-transform group-hover:scale-110" />
              <span className="font-extrabold tracking-tight text-gray-800">
                Paw<span className="text-primary-600">Home</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-2">
            <NavLink to="/" end className={navLinkClass}>Home</NavLink>
            <NavLink to="/pets" className={navLinkClass}>Browse Pets</NavLink>
            <NavLink to="/resources" className={navLinkClass}>Care Resources</NavLink>
            <NavLink to="/about" className={navLinkClass}>About & Contact</NavLink>

            {/* Admin Links */}
            {isAdmin && (
              <NavLink to="/admin" className={navLinkClass} id="nav-admin-dashboard">
                <span className="flex items-center gap-1.5">
                  <LayoutDashboard className="h-4 w-4" />
                  Admin Dashboard
                </span>
              </NavLink>
            )}

            {/* User Profile / Auth Actions */}
            {user ? (
              <div className="flex items-center space-x-3 ml-4 pl-4 border-l border-gray-200">
                {!isAdmin && (
                  <NavLink to="/my-applications" className={navLinkClass}>My Applications</NavLink>
                )}
                <Link
                  to="/profile"
                  className="flex items-center gap-1.5 text-gray-700 hover:text-primary-600 text-sm font-semibold transition"
                  title="View Profile"
                >
                  <UserIcon className="h-5 w-5 p-1 bg-gray-100 rounded-full text-gray-600 hover:bg-primary-50 hover:text-primary-600" />
                  <span className="max-w-[120px] truncate">{user.name}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 text-sm font-medium text-red-600 hover:bg-red-50 px-3 py-2 rounded-lg transition"
                  id="btn-logout"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3 ml-4">
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-primary-600 text-sm font-medium transition"
                  id="btn-login-page"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm hover:shadow transition"
                  id="btn-register-page"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile hamburger menu */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-500 hover:text-gray-900 hover:bg-gray-100 focus:outline-none"
              aria-expanded="false"
              id="hamburger-menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-b border-gray-200 bg-white animate-fade-in-up">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <NavLink to="/" end className={mobileNavLinkClass} onClick={() => setIsOpen(false)}>Home</NavLink>
            <NavLink to="/pets" className={mobileNavLinkClass} onClick={() => setIsOpen(false)}>Browse Pets</NavLink>
            <NavLink to="/resources" className={mobileNavLinkClass} onClick={() => setIsOpen(false)}>Care Resources</NavLink>
            <NavLink to="/about" className={mobileNavLinkClass} onClick={() => setIsOpen(false)}>About & Contact</NavLink>

            {isAdmin && (
              <NavLink to="/admin" className={mobileNavLinkClass} onClick={() => setIsOpen(false)}>
                Admin Dashboard
              </NavLink>
            )}
          </div>

          <div className="pt-4 pb-3 border-t border-gray-100">
            {user ? (
              <div className="px-2 space-y-1">
                {!isAdmin && (
                  <NavLink to="/my-applications" className={mobileNavLinkClass} onClick={() => setIsOpen(false)}>
                    My Applications
                  </NavLink>
                )}
                <NavLink to="/profile" className={mobileNavLinkClass} onClick={() => setIsOpen(false)}>
                  My Profile ({user.name})
                </NavLink>
                <button
                  onClick={handleLogout}
                  className="w-full text-left flex items-center gap-2 px-3 py-2 text-base font-medium text-red-600 hover:bg-red-50 rounded-lg transition"
                >
                  <LogOut className="h-5 w-5" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="px-5 py-2 flex items-center justify-between">
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-primary-600 text-base font-medium transition"
                  onClick={() => setIsOpen(false)}
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg text-base font-semibold transition"
                  onClick={() => setIsOpen(false)}
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
