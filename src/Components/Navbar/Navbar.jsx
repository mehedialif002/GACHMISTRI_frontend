// import React from 'react'
// import { Link } from 'react-router-dom'

// const Navbar = () => {
//   return (
//     <div className='w-full h-16 bg-green-500 flex items-center justify-center'>
//         <ul className='flex space-x-4'>
//             <Link to="/">Home</Link>
//             <Link to="/plants">Plants</Link>
//             <Link to="/services">Services</Link>
//             <Link to="/about">About</Link>
//             <Link to="/contact">Contact</Link>


//         </ul>
//     </div>
//   )
// }

//export default Navbar
// import React, { useState } from 'react'
// import { Link, NavLink } from 'react-router-dom'

// const Navbar = () => {
//     const [menuOpen, setMenuOpen] = useState(false)

//     const links = [
//         { to: '/', label: 'Home' },
//         { to: '/plants', label: 'Plants' },
//         { to: '/services', label: 'Services' },
//         { to: '/about', label: 'About' },
//         { to: '/contact', label: 'Contact' },
//     ]

//     return (
//         <>
//             <style>{`
//         @import url('https://fonts.googleapis.com/css2?family=Lora:wght@600;700&family=DM+Sans:wght@300;400;500&display=swap');

//         .nav-root {
//           background: rgba(249, 246, 240, 0.97);
//           backdrop-filter: blur(12px);
//           border-bottom: 1px solid #e2ddd6;
//           position: sticky;
//           top: 0;
//           z-index: 100;
//           width: 100%;
//         }

//         .nav-inner {
//           max-width: 1280px;
//           margin: 0 auto;
//           padding: 0 clamp(16px, 4vw, 40px);
//           display: flex;
//           align-items: center;
//           justify-content: space-between;
//           height: clamp(120px, 8vw, 72px);
//           gap: 16px;
//         }

//         .nav-brand {
//           text-decoration: none;
//           display: flex;
//           align-items: center;
//           gap: 8px;
//           flex-shrink: 0;
//         }
//         .nav-brand-text {
//           font-family: 'Lora', Georgia, serif;
//           font-size: clamp(18px, 2.5vw, 26px);
//           font-weight: 700;
//           color: #1e3d1a;
//           letter-spacing: -0.3px;
//           white-space: nowrap;
//         }

//         .nav-links {
//           display: flex;
//           align-items: center;
//           gap: clamp(50px, 2.5vw, 100px);
//           list-style: none;
//           margin: 0;
//           padding: 0;
//           font-family: 'DM Sans', sans-serif;
//         }
//         .nav-link {
//           font-size: clamp(20px, 1.2vw, 13px);
//           font-weight: 1000;
//           color: #5a6b57;
//           text-decoration: none;
//           padding-bottom: 5px;
//           border-bottom: 2px solid transparent;
//           transition: color 0.2s, border-color 0.2s;
//           white-space: nowrap;
//         }
//         .nav-link:hover { color: #3a6b35; }
//         .nav-link.active {
//           color: #3a6b35;
//           font-weight: 500;
//           border-bottom-color: #3a6b35;
//         }

//         .nav-signin {
//           font-family: 'DM Sans', sans-serif;
//           background: #3a6b35;
//           color: white;
//           border: none;
//           padding: clamp(7px, 1vw, 10px) clamp(14px, 2vw, 22px);
//           border-radius: 70px;
//           font-size: clamp(20px, 1.1vw, 14px);
//           font-weight: 800;
//           cursor: pointer;
//           transition: all 0.2s ease;
//           text-decoration: none;
//           white-space: nowrap;
//           flex-shrink: 0;
//         }
//         .nav-signin:hover {
//           background: #2d5229;
//           transform: translateY(-1px);
//           box-shadow: 0 6px 16px rgba(58, 107, 53, 0.28);
//         }

//         .nav-hamburger {
//           display: none;
//           flex-direction: column;
//           gap: 5px;
//           background: none;
//           border: none;
//           cursor: pointer;
//           padding: 6px;
//           border-radius: 8px;
//           flex-shrink: 0;
//         }
//         .nav-hamburger:hover { background: #eef4eb; }
//         .nav-hamburger span {
//           display: block;
//           width: 22px;
//           height: 2px;
//           background: #3a6b35;
//           border-radius: 2px;
//           transition: all 0.3s;
//         }

//         .nav-mobile {
//           font-family: 'DM Sans', sans-serif;
//           border-top: 1px solid #e2ddd6;
//           background: #f9f6f0;
//           padding: 12px 16px 16px;
//         }
//         .nav-mobile ul {
//           list-style: none;
//           margin: 0;
//           padding: 0;
//           display: flex;
//           flex-direction: column;
//           gap: 2px;
//         }
        
//         .nav-mobile-link {
//           display: block;
//           padding: 10px 14px;
//           border-radius: 10px;
//           text-decoration: none;
//           font-size: 15px;
//           font-weight: 400;
//           color: #4a5e47;
//           transition: background 0.15s, color 0.15s;
//         }
//         .nav-mobile-link:hover { background: #eef4eb; color: #3a6b35; }
//         .nav-mobile-link.active { background: #eef4eb; color: #3a6b35; font-weight: 500; }

//         .nav-mobile-signin {
//           display: block;
//           text-align: center;
//           margin-top: 10px;
//           font-family: 'DM Sans', sans-serif;
//           background: #3a6b35;
//           color: white;
//           text-decoration: none;
//           padding: 11px;
//           border-radius: 50px;
//           font-size: 14px;
//           font-weight: 500;
//         }

//         @media (max-width: 820px) {
//           .nav-links { display: none; }
//           .nav-signin-desktop { display: none; }
//           .nav-hamburger { display: flex; }
//         }

//         @media (min-width: 821px) {
//           .nav-mobile { display: none; }
//           .nav-hamburger { display: none; }
//         }
//       `}</style>

//             <nav className="nav-root">
//                 <div className="nav-inner">

//                     {/* Brand */}
//                     <Link to="/">
                    
//                        <img className='w-25' src="Logo/lo.png" alt="LOGO"/>
//                     </Link>

//                     {/* Desktop Links */}
//                     <ul className="nav-links">
//                         {links.map(({ to, label }) => (
//                             <li key={to}>
//                                 <NavLink
//                                     to={to}
//                                     className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
//                                 >
//                                     {label}
//                                 </NavLink>
//                             </li>
//                         ))}
//                     </ul>

//                     {/* Right: Sign In + Hamburger */}
                    
//                     <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
//                         <Link to="/signin" className="nav-signin nav-signin-desktop">
//                             Sign In
//                         </Link>
//                         <button
//                             className="nav-hamburger"
//                             onClick={() => setMenuOpen(!menuOpen)}
//                             aria-label="Toggle menu"
//                         >
//                             <span style={menuOpen ? { transform: 'rotate(45deg) translate(5px, 5px)' } : {}} />
//                             <span style={menuOpen ? { opacity: 0 } : {}} />
//                             <span style={menuOpen ? { transform: 'rotate(-45deg) translate(5px, -5px)' } : {}} />
//                         </button>
//                     </div>
//                 </div>

//                 {/* Mobile Menu */}
//                 {menuOpen && (
//                     <div className="nav-mobile">
//                         <ul>
//                             {links.map(({ to, label }) => (
//                                 <li key={to}>
//                                     <NavLink
//                                         to={to}
//                                         onClick={() => setMenuOpen(false)}
//                                         className={({ isActive }) => `nav-mobile-link${isActive ? ' active' : ''}`}
//                                     >
//                                         {label}
//                                     </NavLink>
//                                 </li>
//                             ))}
//                         </ul>
//                         <Link to="/signin" className="nav-mobile-signin" onClick={() => setMenuOpen(false)}>
//                             Sign In
//                         </Link>
//                     </div>
//                 )}
//             </nav>
//         </>
//     )
// }

// export default Navbar
import React, { useState, useRef, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext/AuthContext'

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const [dropdownOpen, setDropdownOpen] = useState(false)
    const dropdownRef = useRef(null)
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    const links = [
        { to: '/', label: 'Home' },
        { to: '/plants', label: 'Plants' },
        { to: '/services', label: 'Services' },
        { to: '/about', label: 'About' },
        { to: '/contact', label: 'Contact' },
    ]

    // Close dropdown on outside click
    useEffect(() => {
        const handler = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setDropdownOpen(false)
            }
        }
        document.addEventListener('mousedown', handler)
        return () => document.removeEventListener('mousedown', handler)
    }, [])

    const handleLogout = () => {
        logout()
        setDropdownOpen(false)
        setMenuOpen(false)
        navigate('/')
    }

    // Get initials for avatar
    const initials = user?.firstName
        ? user.firstName.charAt(0).toUpperCase()
        : user?.email?.charAt(0).toUpperCase() ?? '?'

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:wght@600;700&family=DM+Sans:wght@300;400;500&display=swap');

        .nav-root {
          background: rgba(249, 246, 240, 0.97);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid #e2ddd6;
          position: sticky;
          top: 0;
          z-index: 100;
          width: 100%;
        }
        .nav-inner {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 clamp(16px, 4vw, 40px);
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: clamp(120px, 8vw, 72px);
          gap: 16px;
        }
        .nav-brand {
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
        }
        .nav-links {
          display: flex;
          align-items: center;
          gap: clamp(50px, 2.5vw, 100px);
          list-style: none;
          margin: 0;
          padding: 0;
          font-family: 'DM Sans', sans-serif;
        }
        .nav-link {
          font-size: clamp(20px, 1.2vw, 13px);
          font-weight: 1000;
          color: #5a6b57;
          text-decoration: none;
          padding-bottom: 5px;
          border-bottom: 2px solid transparent;
          transition: color 0.2s, border-color 0.2s;
          white-space: nowrap;
        }
        .nav-link:hover { color: #3a6b35; }
        .nav-link.active {
          color: #3a6b35;
          font-weight: 500;
          border-bottom-color: #3a6b35;
        }

        /* --- Sign In button (guest) --- */
        .nav-signin {
          font-family: 'DM Sans', sans-serif;
          background: #3a6b35;
          color: white;
          border: none;
          padding: clamp(7px, 1vw, 10px) clamp(14px, 2vw, 22px);
          border-radius: 70px;
          font-size: clamp(20px, 1.1vw, 14px);
          font-weight: 800;
          cursor: pointer;
          transition: all 0.2s ease;
          text-decoration: none;
          white-space: nowrap;
          flex-shrink: 0;
        }
        .nav-signin:hover {
          background: #2d5229;
          transform: translateY(-1px);
          box-shadow: 0 6px 16px rgba(58, 107, 53, 0.28);
        }

        /* --- Profile avatar + dropdown --- */
        .nav-profile-wrap {
          position: relative;
          flex-shrink: 0;
        }
        .nav-avatar {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          background: #3a6b35;
          color: white;
          font-family: 'DM Sans', sans-serif;
          font-size: 15px;
          font-weight: 600;
          border: 2px solid #c8dfc6;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: box-shadow 0.2s, border-color 0.2s;
          user-select: none;
        }
        .nav-avatar:hover {
          box-shadow: 0 0 0 3px rgba(58,107,53,0.18);
          border-color: #3a6b35;
        }
        .nav-dropdown {
          position: absolute;
          top: calc(100% + 10px);
          right: 0;
          background: white;
          border: 1px solid #e2ddd6;
          border-radius: 14px;
          box-shadow: 0 8px 28px rgba(30,61,26,0.13);
          min-width: 200px;
          padding: 8px;
          animation: dropFade 0.15s ease both;
          z-index: 200;
          font-family: 'DM Sans', sans-serif;
        }
        @keyframes dropFade {
          from { opacity: 0; transform: translateY(-6px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        .nav-dropdown-user {
          padding: 10px 12px 12px;
          border-bottom: 1px solid #f0ece6;
          margin-bottom: 6px;
        }
        .nav-dropdown-name {
          font-size: 14px;
          font-weight: 500;
          color: #1e3d1a;
        }
        .nav-dropdown-email {
          font-size: 12px;
          color: #8a9e87;
          margin-top: 2px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          max-width: 176px;
        }
        .nav-dropdown-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 9px 12px;
          border-radius: 9px;
          font-size: 13px;
          font-weight: 400;
          color: #3a4f38;
          text-decoration: none;
          cursor: pointer;
          transition: background 0.15s, color 0.15s;
          background: none;
          border: none;
          width: 100%;
          text-align: left;
          font-family: 'DM Sans', sans-serif;
        }
        .nav-dropdown-item:hover { background: #eef4eb; color: #3a6b35; }
        .nav-dropdown-item.logout { color: #c0392b; }
        .nav-dropdown-item.logout:hover { background: #fef2f2; color: #c0392b; }

        /* --- Hamburger --- */
        .nav-hamburger {
          display: none;
          flex-direction: column;
          gap: 5px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 6px;
          border-radius: 8px;
          flex-shrink: 0;
        }
        .nav-hamburger:hover { background: #eef4eb; }
        .nav-hamburger span {
          display: block;
          width: 22px;
          height: 2px;
          background: #3a6b35;
          border-radius: 2px;
          transition: all 0.3s;
        }

        /* --- Mobile menu --- */
        .nav-mobile {
          font-family: 'DM Sans', sans-serif;
          border-top: 1px solid #e2ddd6;
          background: #f9f6f0;
          padding: 12px 16px 16px;
        }
        .nav-mobile ul {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .nav-mobile-link {
          display: block;
          padding: 10px 14px;
          border-radius: 10px;
          text-decoration: none;
          font-size: 15px;
          font-weight: 400;
          color: #4a5e47;
          transition: background 0.15s, color 0.15s;
        }
        .nav-mobile-link:hover { background: #eef4eb; color: #3a6b35; }
        .nav-mobile-link.active { background: #eef4eb; color: #3a6b35; font-weight: 500; }

        .nav-mobile-signin {
          display: block;
          text-align: center;
          margin-top: 10px;
          font-family: 'DM Sans', sans-serif;
          background: #3a6b35;
          color: white;
          text-decoration: none;
          padding: 11px;
          border-radius: 50px;
          font-size: 14px;
          font-weight: 500;
        }
        .nav-mobile-user-info {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          margin-top: 8px;
          border-top: 1px solid #e2ddd6;
        }
        .nav-mobile-avatar {
          width: 34px; height: 34px;
          border-radius: 50%;
          background: #3a6b35;
          color: white;
          font-size: 14px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .nav-mobile-user-name { font-size: 14px; font-weight: 500; color: #1e3d1a; }
        .nav-mobile-user-email { font-size: 12px; color: #8a9e87; }
        .nav-mobile-logout {
          width: 100%;
          margin-top: 8px;
          padding: 10px;
          background: #fef2f2;
          border: 1px solid #fca5a5;
          border-radius: 10px;
          color: #c0392b;
          font-size: 14px;
          font-weight: 500;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          text-align: center;
        }

        @media (max-width: 820px) {
          .nav-links { display: none; }
          .nav-signin-desktop { display: none; }
          .nav-profile-desktop { display: none; }
          .nav-hamburger { display: flex; }
        }
        @media (min-width: 821px) {
          .nav-mobile { display: none; }
          .nav-hamburger { display: none; }
        }
      `}</style>

            <nav className="nav-root">
                <div className="nav-inner">

                    {/* Brand */}
                    <Link to="/" className="nav-brand">
                        <img className='w-25' src="Logo/lo.png" alt="LOGO" />
                    </Link>

                    {/* Desktop Links */}
                    <ul className="nav-links">
                        {links.map(({ to, label }) => (
                            <li key={to}>
                                <NavLink
                                    to={to}
                                    className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                                >
                                    {label}
                                </NavLink>
                            </li>
                        ))}
                    </ul>

                    {/* Right side */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>

                        {user ? (
                            /* ── Authenticated: avatar + dropdown ── */
                            <div className="nav-profile-wrap nav-profile-desktop" ref={dropdownRef}>
                                <div
                                    className="nav-avatar"
                                    onClick={() => setDropdownOpen(!dropdownOpen)}
                                    title={user.firstName || user.email}
                                >
                                    {initials}
                                </div>

                                {dropdownOpen && (
                                    <div className="nav-dropdown">
                                        <div className="nav-dropdown-user">
                                            <div className="nav-dropdown-name">
                                                {user.firstName || 'User'}
                                            </div>
                                            <div className="nav-dropdown-email">{user.email}</div>
                                        </div>

                                        {user.role === 'admin' && (
                                            <Link
                                                to="/dashboard"
                                                className="nav-dropdown-item"
                                                onClick={() => setDropdownOpen(false)}
                                            >
                                                🛠️ Dashboard
                                            </Link>
                                        )}

                                        <Link
                                            to="/profile"
                                            className="nav-dropdown-item"
                                            onClick={() => setDropdownOpen(false)}
                                        >
                                            👤 My Profile
                                        </Link>

                                        <button
                                            className="nav-dropdown-item logout"
                                            onClick={handleLogout}
                                        >
                                            🚪 Logout
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : (
                            /* ── Guest: Sign In button ── */
                            <Link to="/signin" className="nav-signin nav-signin-desktop">
                                Sign In
                            </Link>
                        )}

                        {/* Hamburger */}
                        <button
                            className="nav-hamburger"
                            onClick={() => setMenuOpen(!menuOpen)}
                            aria-label="Toggle menu"
                        >
                            <span style={menuOpen ? { transform: 'rotate(45deg) translate(5px, 5px)' } : {}} />
                            <span style={menuOpen ? { opacity: 0 } : {}} />
                            <span style={menuOpen ? { transform: 'rotate(-45deg) translate(5px, -5px)' } : {}} />
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {menuOpen && (
                    <div className="nav-mobile">
                        <ul>
                            {links.map(({ to, label }) => (
                                <li key={to}>
                                    <NavLink
                                        to={to}
                                        onClick={() => setMenuOpen(false)}
                                        className={({ isActive }) => `nav-mobile-link${isActive ? ' active' : ''}`}
                                    >
                                        {label}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>

                        {user ? (
                            <>
                                <div className="nav-mobile-user-info">
                                    <div className="nav-mobile-avatar">{initials}</div>
                                    <div>
                                        <div className="nav-mobile-user-name">{user.firstName || 'User'}</div>
                                        <div className="nav-mobile-user-email">{user.email}</div>
                                    </div>
                                </div>
                                <button className="nav-mobile-logout" onClick={handleLogout}>
                                     Logout
                                </button>
                            </>
                        ) : (
                            <Link to="/signin" className="nav-mobile-signin" onClick={() => setMenuOpen(false)}>
                                Sign In
                            </Link>
                        )}
                    </div>
                )}
            </nav>
        </>
    )
}

export default Navbar
