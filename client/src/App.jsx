import { useEffect, useState } from 'react'

function App() {
    const [screen, setScreen] = useState('splash')
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [user, setUser] = useState(null)
    const [token, setToken] = useState(null)

    // Display the breathing animation for six seconds.
    useEffect(() => {
        const timer = setTimeout(() => {
            setScreen('welcome')
        }, 6000)

        return () => clearTimeout(timer)
    }, [])

        // Register a new user through the Express API.
    async function handleRegister(event) {
        event.preventDefault()

        if (loading) return

        setError('')

        const formData = new FormData(event.currentTarget)

        const firstName = formData.get('firstName').trim()
        const lastName = formData.get('lastName').trim()
        const email = formData.get('emailAddress').trim()
        const password = formData.get('password')
        const confirmPassword = formData.get('confirmPassword')

        if (!firstName || !lastName) {
            setError('Please enter your first and last name.')
            return
        }

        if (password !== confirmPassword) {
            setError('Passwords do not match.')
            return
        }

        if (password.length < 8) {
            setError('Password must be at least 8 characters.')
            return
        }

        setLoading(true)

        try {
            const apiUrl = import.meta.env.VITE_API_URL ||
                'http://localhost:5001'

            const response = await fetch(
                `${apiUrl}/api/auth/register`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        name: `${firstName} ${lastName}`,
                        email,
                        password
                    })
                }
            )

            const data = await response.json()

            if (!response.ok) {
                throw new Error(
                    data.message || 'Registration failed.'
                )
            }

            setUser(data.user)
            setToken(data.token)
            setShowPassword(false)
            setShowConfirmPassword(false)
            setScreen('dashboard')

        } catch (err) {
            setError(err.message || 'Something went wrong.')
        } finally {
            setLoading(false)
        }
    }

    // Log in an existing user through the Express API.
    async function handleLogin(event) {
        event.preventDefault()

        if (loading) return

        setError('')

        const formData = new FormData(event.currentTarget)
        const email = formData.get('emailAddress').trim()
        const password = formData.get('password')

        setLoading(true)

        try {
            const apiUrl = import.meta.env.VITE_API_URL ||
                'http://localhost:5001'

            const response = await fetch(
                `${apiUrl}/api/auth/login`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            )

            const data = await response.json()

            if (!response.ok) {
                throw new Error(
                    data.message || 'Login failed.'
                )
            }

            setUser(data.user)
            setToken(data.token)
            setShowPassword(false)
            setScreen('dashboard')

        } catch (err) {
            setError(err.message || 'Something went wrong.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <main className="app-container">

            {/* Animated splash screen */}
            {screen === 'splash' && (
                <section
                    id="splashScreen"
                    className="app-screen active"
                    aria-label="Gently splash screen"
                >
                    <div className="splash-art">
                        <img
                            src="/images/green-orb.svg"
                            alt=""
                            className="green-orb"
                        />

                        <img
                            src="/images/gently-logo.svg"
                            alt="Gently"
                            className="splash-logo"
                        />
                    </div>
                </section>
            )}

            {/* Temporary welcome screen */}
            {screen === 'welcome' && (
                <section className="app-screen active onboarding-screen">
                    <h1>Find Your Inner Peace</h1>

                    <img
                        src="/images/Inner_Peace.png"
                        alt="A peaceful person sitting in meditation"
                        className="onboarding-illustration"
                    />

                    <p className="onboarding-message">
                        Gently nurtures emotional ease, creating
                        a calm and steady state of mind.
                    </p>
                    
                    <button
                        className="primary-button"
                        type="button"
                        onClick={() => setScreen('register')}
                    >

                        Begin <span aria-hidden="true">→</span>
                    </button>

                    <button
                        className="secondary-button"
                        type="button"
                        onClick={() => setScreen('login')}
                    >
                        Already have an account? Log In
                    </button>

                </section>
            )}

                        {/* Create Account screen */}
            {screen === 'register' && (
                <section
                    id="accountScreen"
                    className="app-screen active form-screen"
                    aria-labelledby="accountTitle"
                >
                    <button
                        className="back-button"
                        type="button"
                        aria-label="Return to Welcome"
                        disabled={loading}
                        onClick={() => {
                            setError('')
                            setShowPassword(false)
                            setShowConfirmPassword(false)
                            setScreen('welcome')
                        }}
                    >
                        ←
                    </button>

                    <div className="form-heading">
                        <h1 id="accountTitle">Create New Account</h1>
                        <p>Begin your personal wellness journey.</p>
                    </div>

                    <form
                        id="accountForm"
                        onSubmit={handleRegister}
                    >
                        <div className="form-row">
                            <div className="form-field">
                                <label htmlFor="firstName">First name</label>
                                <input
                                    type="text"
                                    id="firstName"
                                    name="firstName"
                                    autoComplete="given-name"
                                    required
                                />
                            </div>

                            <div className="form-field">
                                <label htmlFor="lastName">Last name</label>
                                <input
                                    type="text"
                                    id="lastName"
                                    name="lastName"
                                    autoComplete="family-name"
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-field">
                            <label htmlFor="emailAddress">Email</label>
                            <input
                                type="email"
                                id="emailAddress"
                                name="emailAddress"
                                autoComplete="email"
                                required
                            />
                        </div>

                        <div className="form-field password-field">
                            <label htmlFor="password">Password</label>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                id="password"
                                name="password"
                                autoComplete="new-password"
                                minLength={8}
                                required
                            />
                            <button
                                className="show-password-button"
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? 'Hide' : 'Show'}
                            </button>
                        </div>

                        <div className="form-field password-field">
                        <label htmlFor="confirmPassword">
                            Confirm Password
                        </label>
                        <input
                            type={showConfirmPassword ? 'text' : 'password'}
                            id="confirmPassword"
                            name="confirmPassword"
                            autoComplete="new-password"
                            minLength={8}
                            required
                        />
                        <button
                            className="show-password-button"
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        >
                            {showConfirmPassword ? 'Hide' : 'Show'}
                        </button>
                    </div>

                        {error && (
                            <p
                                role="alert"
                                style={{ color: '#ff9b9b' }}
                            >
                                {error}
                            </p>
                        )}

                        <button
                            className="primary-button"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? 'Creating account...' : "Let's Go →"}
                        </button>
                    </form>

                    <button
                        className="text-link-button"
                        type="button"
                        disabled={loading}
                        onClick={() => {
                            setError('')
                            setShowPassword(false)
                            setShowConfirmPassword(false)
                            setScreen('login')
                        }}
                    >
                        Already have an account? <strong>Log In</strong>
                    </button>
                </section>
            )}

                        {/* Login screen */}
            {screen === 'login' && (
                <section
                    id="loginScreen"
                    className="app-screen active form-screen"
                    aria-labelledby="loginTitle"
                >
                    <button
                        className="back-button"
                        type="button"
                        aria-label="Return to Welcome"
                        disabled={loading}
                        onClick={() => {
                            setError('')
                            setShowPassword(false)
                            setScreen('welcome')
                        }}
                    >
                        ←
                    </button>

                    <div className="form-heading">
                        <h1 id="loginTitle">Welcome Back</h1>
                        <p>Continue your personal wellness journey.</p>
                    </div>

                    <form
                        id="loginForm"
                        onSubmit={handleLogin}
                    >
                        <div className="form-field">
                            <label htmlFor="loginEmail">Email</label>
                            <input
                                type="email"
                                id="loginEmail"
                                name="emailAddress"
                                autoComplete="email"
                                required
                            />
                        </div>

                        <div className="form-field password-field">
                            <label htmlFor="loginPassword">Password</label>
                            <input
                                type={showPassword ? 'text' : 'password'}
                                id="loginPassword"
                                name="password"
                                autoComplete="current-password"
                                required
                            />
                            <button
                                className="show-password-button"
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? 'Hide' : 'Show'}
                            </button>
                        </div>

                        {error && (
                            <p
                                role="alert"
                                style={{ color: '#ff9b9b' }}
                            >
                                {error}
                            </p>
                        )}

                        <button
                            className="primary-button"
                            type="submit"
                            disabled={loading}
                        >
                            {loading ? 'Logging in...' : 'Log In →'}
                        </button>
                    </form>

                    <button
                        className="text-link-button"
                        type="button"
                        disabled={loading}
                        onClick={() => {
                            setError('')
                            setShowPassword(false)
                            setShowConfirmPassword(false)
                            setScreen('register')
                        }}
                    >
                        Don't have an account? <strong>Sign Up</strong>
                    </button>
                </section>
            )}

                        {/* Temporary wellness dashboard */}
            {screen === 'dashboard' && user && token && (
                <section
                    id="dashboardScreen"
                    className="app-screen active onboarding-screen"
                >
                    <h1>Welcome, {user.name.split(' ')[0]}!</h1>

                    <img
                        src="/images/Inner_Peace.png"
                        alt="Peaceful meditation"
                        className="onboarding-illustration"
                    />

                    <p className="onboarding-message">
                        Your personal wellness journey begins here.
                    </p>

                    <p role="status">
                        You are successfully signed in.
                    </p>

                    <button
                        className="primary-button"
                        type="button"
                        onClick={() => {
                            setUser(null)
                            setToken(null)
                            setError('')
                            setScreen('welcome')
                        }}
                    >
                        Log Out
                    </button>
                </section>
            )}

        </main>
    )
}

export default App