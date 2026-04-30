import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../Navbar/AuthContext/AuthContext'

const SignIn = () => {
    const navigate = useNavigate()
    const { login } = useAuth()
    const [formData, setFormData] = useState({ email: '', password: '' })
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [showPassword, setShowPassword] = useState(false)

    // ✅ Same approach as your working code — renderButton instead of prompt()
    useEffect(() => {
        const script = document.createElement('script')
        script.src = 'https://accounts.google.com/gsi/client'
        script.async = true
        script.defer = true
        script.onload = () => initGoogle()  // ✅ init AFTER script loads
        document.body.appendChild(script)
        return () => document.body.removeChild(script)
    }, [])

    function initGoogle() {
        if (!window.google) return
        window.google.accounts.id.initialize({
            client_id: '101204484621-jvecmcb4qikvqhphkuh3nnqc2r8fumr5.apps.googleusercontent.com',
            callback: handleGoogleResponse
        })
        const btn = document.getElementById('googleBtnSignin')
        if (btn) {
            window.google.accounts.id.renderButton(btn, {
                theme: 'outline',
                size: 'large',
                width: '100%',
                text: 'signin_with',
                shape: 'rectangular',
            })
        }
    }

    async function handleGoogleResponse(response) {
        setError('')
        try {
            const res = await fetch('http://localhost:8000/google_login/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token: response.credential })
            })
            const data = await res.json()

            if (data.status && data.tokens) {
                login({
                    access: data.tokens.access,
                    refresh: data.tokens.refresh,
                    email: data.email,
                    role: data.role,
                    first_name: data.first_name,
                })
                navigate(data.role === 'admin' ? '/dashboard' : '/')
            } else {
                setError(data.error || 'Google login failed.')
            }
        } catch {
            setError('Server error during Google Sign-In.')
        }
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
        setError('')
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        try {
            const response = await fetch('http://localhost:8000/api/token/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: formData.email,
                    password: formData.password,
                }),
            })

            const data = await response.json()

            if (response.ok) {
                login(data)
                navigate(data.role === 'admin' ? '/dashboard' : '/')
            } else {
                setError(data.detail || 'Invalid email or password.')
            }
        } catch (err) {
            setError('Server error. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,500;0,600;0,700;1,400&family=DM+Sans:wght@300;400;500&display=swap');

        .signin-page {
          min-height: 100vh;
          display: flex;
          font-family: 'DM Sans', sans-serif;
          background: #f9f6f0;
        }
        .signin-right {
          flex: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 40px 24px;
        }
        .signin-form-box {
          width: 100%;
          max-width: 420px;
        }
        .signin-subheading {
          color: #7a8c76;
          font-size: 17px;
          font-weight: 300;
          margin-bottom: 36px;
        }
        .signin-subheading a {
          color: #153312ff;
          font-weight: 500;
          text-decoration: underline;
        }
        .form-group { margin-bottom: 20px; }
        .form-label {
          display: block;
          font-size: 13px;
          font-weight: 500;
          color: #3a4f38;
          margin-bottom: 8px;
          letter-spacing: 0.02em;
        }
        .form-input-wrap { position: relative; }
        .form-input {
          width: 100%;
          padding: 13px 16px;
          border: 1.5px solid #ddd8d0;
          border-radius: 12px;
          font-size: 14px;
          font-family: 'DM Sans', sans-serif;
          color: #1e3d1a;
          background: white;
          transition: border-color 0.2s, box-shadow 0.2s;
          box-sizing: border-box;
          outline: none;
        }
        .form-input:focus {
          border-color: #3a6b35;
          box-shadow: 0 0 0 3px rgba(58,107,53,0.1);
        }
        .form-input.has-error {
          border-color: #e05252;
          box-shadow: 0 0 0 3px rgba(224,82,82,0.1);
        }
        .form-input-icon {
          position: absolute;
          left: 14px;
          top: 50%;
          transform: translateY(-50%);
          font-size: 16px;
          pointer-events: none;
        }
        .form-input.with-icon { padding-left: 42px; }
        .password-toggle {
          position: absolute;
          right: 14px;
          top: 50%; transform: translateY(-50%);
          background: none; border: none;
          cursor: pointer; font-size: 16px;
          color: #7a8c76; padding: 0;
        }
        .password-toggle:hover { color: #3a6b35; }
        .error-box {
          background: #fef2f2;
          border: 1px solid #fca5a5;
          border-radius: 10px;
          padding: 12px 16px;
          font-size: 13px;
          color: #dc2626;
          margin-bottom: 20px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .signin-btn {
          width: 100%;
          padding: 14px;
          background: #3a6b35;
          color: white;
          border: none;
          border-radius: 12px;
          font-size: 15px;
          font-weight: 500;
          font-family: 'DM Sans', sans-serif;
          cursor: pointer;
          transition: all 0.2s ease;
          margin-top: 8px;
        }
        .signin-btn:hover:not(:disabled) {
          background: #2d5229;
          transform: translateY(-1px);
          box-shadow: 0 8px 20px rgba(58,107,53,0.25);
        }
        .signin-btn:disabled { opacity: 0.7; cursor: not-allowed; }
        .divider {
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 24px 0;
          color: #b0a89e;
          font-size: 12px;
        }
        .divider::before, .divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: #e2ddd6;
        }
        .forgot-link {
          display: block;
          text-align: right;
          font-size: 12px;
          color: #3a6b35;
          text-decoration: none;
          margin-top: 6px;
          font-weight: 500;
        }
        .forgot-link:hover { text-decoration: underline; }

        /* ✅ Google button container */
        .google-btn-wrap {
          display: flex;
          justify-content: center;
          margin-top: 4px;
        }
        .google-btn-wrap > div {
          width: 100% !important;
        }

        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .signin-form-box { animation: fadeUp 0.5s ease both; }
        .logo_pic {
          display: block;
          margin: 0 auto 8px;
          max-width: 160px;
        }
        @media (max-width: 768px) {
          .signin-right { padding: 32px 20px; }
        }
      `}</style>

            <div className="signin-page">
                <div className="signin-right">
                    <div className="signin-form-box">

                        <Link to="/">
                            <img className='logo_pic' src="Logo/lo.png" alt="LOGO" />
                        </Link>

                        <p className="signin-subheading">
                            অ্যাকাউন্ট নেই?{' '}
                            <Link to="/register">Register</Link>
                        </p>

                        {error && (
                            <div className="error-box">
                                <span>⚠️</span> {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <label className="form-label">ইমেইল</label>
                                <div className="form-input-wrap">
                                    <span className="form-input-icon">✉️</span>
                                    <input
                                        type="email"
                                        name="email"
                                        className={`form-input with-icon ${error ? 'has-error' : ''}`}
                                        placeholder="your@email.com"
                                        
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="form-label">পাসওয়ার্ড</label>
                                <div className="form-input-wrap">
                                    <span className="form-input-icon">🔒</span>
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        name="password"
                                        className={`form-input with-icon ${error ? 'has-error' : ''}`}
                                        placeholder="••••••••"
                                        
                                        onChange={handleChange}
                                        required
                                    />
                                    <button
                                        type="button"
                                        className="password-toggle"
                                        onClick={() => setShowPassword(!showPassword)}
                                    >
                                        {showPassword ? '🙈' : '👁️'}
                                    </button>
                                </div>
                                <a href="#" className="forgot-link">পাসওয়ার্ড ভুলে গেছেন?</a>
                            </div>

                            <button type="submit" className="signin-btn" disabled={loading}>
                                {loading ? '⏳ লগিন হচ্ছে...' : 'লগিন করুন →'}
                            </button>
                        </form>

                        <div className="divider">অথবা</div>

                        {/* ✅ Google renders its own button here — no custom button needed */}
                        <div className="google-btn-wrap">
                            <div id="googleBtnSignin"></div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default SignIn