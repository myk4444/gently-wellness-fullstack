import { useEffect, useState } from 'react'

function App() {
    const [screen, setScreen] = useState('splash')
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)
    const [user, setUser] = useState(null)
    const [token, setToken] = useState(null)

    // Wellness journal state
    const [mood, setMood] = useState('')
    const [reflection, setReflection] = useState('')
    const [journals, setJournals] = useState([])
    const [editingId, setEditingId] = useState(null)
    const [journalMessage, setJournalMessage] = useState('')
    const [journalLoading, setJournalLoading] = useState(false)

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
            setScreen('anxiety')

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

        // Retrieve the authenticated user's journal entries.
    useEffect(() => {
        if (screen !== 'dashboard' || !token) return

        const controller = new AbortController()

        async function fetchJournals() {
            setJournalLoading(true)
            setJournalMessage('')

            try {
                const apiUrl = import.meta.env.VITE_API_URL ||
                    'http://localhost:5001'

                const response = await fetch(
                    `${apiUrl}/api/journals`,
                    {
                        headers: {
                            Authorization: `Bearer ${token}`
                        },
                        signal: controller.signal
                    }
                )

                const data = await response.json()

                if (!response.ok) {
                    throw new Error(
                        data.message || 'Unable to load journal entries.'
                    )
                }

                if (!controller.signal.aborted) {
                    setJournals(data)
                }

            } catch (err) {
                if (!controller.signal.aborted) {
                    setJournalMessage(err.message)
                }
            } finally {
                if (!controller.signal.aborted) {
                    setJournalLoading(false)
                }
            }
        }

        fetchJournals()

        return () => controller.abort()
    }, [screen, token])

        // Create or update a wellness journal entry.
    async function handleSaveJournal(event) {
        event.preventDefault()

        if (journalLoading || !token) return

        setJournalMessage('')

        if (!mood || !reflection.trim()) {
            setJournalMessage(
                'Please select a mood and write a reflection.'
            )
            return
        }

        setJournalLoading(true)

        try {
            const apiUrl = import.meta.env.VITE_API_URL ||
                'http://localhost:5001'

            const url = editingId
                ? `${apiUrl}/api/journals/${editingId}`
                : `${apiUrl}/api/journals`

            const response = await fetch(url, {
                method: editingId ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify({
                    mood,
                    reflection: reflection.trim()
                })
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(
                    data.message || 'Unable to save reflection.'
                )
            }

            if (editingId) {
                setJournals(previous =>
                    previous.map(entry =>
                        entry._id === editingId ? data : entry
                    )
                )
                setJournalMessage('Reflection updated successfully.')
            } else {
                setJournals(previous => [data, ...previous])
                setJournalMessage('Your reflection has been saved.')
            }

            setMood('')
            setReflection('')
            setEditingId(null)

        } catch (err) {
            setJournalMessage(err.message)
        } finally {
            setJournalLoading(false)
        }
    }

        // Load an existing reflection into the journal form.
    function handleEditJournal(entry) {
        if (journalLoading) return

        setMood(entry.mood)
        setReflection(entry.reflection)
        setEditingId(entry._id)
        setJournalMessage('')
    }

    // Cancel editing and reset the journal form.
    function handleCancelEdit() {
        setMood('')
        setReflection('')
        setEditingId(null)
        setJournalMessage('')
    }

    // Delete a wellness journal entry.
    async function handleDeleteJournal(id) {
        if (journalLoading || !token) return

        const confirmed = window.confirm(
            'Are you sure you want to delete this reflection?'
        )

        if (!confirmed) return

        setJournalLoading(true)
        setJournalMessage('')

        try {
            const apiUrl = import.meta.env.VITE_API_URL ||
                'http://localhost:5001'

            const response = await fetch(
                `${apiUrl}/api/journals/${id}`,
                {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            const data = await response.json()

            if (!response.ok) {
                throw new Error(
                    data.message || 'Unable to delete reflection.'
                )
            }

            setJournals(previous =>
                previous.filter(entry => entry._id !== id)
            )

            if (editingId === id) {
                handleCancelEdit()
            }

            setJournalMessage('Reflection deleted successfully.')

        } catch (err) {
            setJournalMessage(err.message)
        } finally {
            setJournalLoading(false)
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

                        {/* Reduce Anxiety screen */}
            {screen === 'anxiety' && user && token && (
                <section
                    id="anxietyScreen"
                    className="app-screen active onboarding-screen"
                    aria-labelledby="anxietyTitle"
                >
                    <h1
                        id="anxietyTitle"
                        className="onboarding-title"
                    >
                        Reduce Anxiety
                    </h1>

                    <img
                        src="/images/downward-facing-dog.png"
                        alt="A person practicing downward-facing dog yoga"
                        className="onboarding-illustration"
                    />

                    <p className="onboarding-message">
                        Slow down, release tension, and create
                        space for a calmer state of mind.
                    </p>

                    <button
                        className="primary-button"
                        type="button"
                        onClick={() => setScreen('meditate')}
                    >
                        Next <span aria-hidden="true">→</span>
                    </button>
                </section>
            )}

            {/* Meditate screen */}
            {screen === 'meditate' && user && token && (
                <section
                    id="meditateScreen"
                    className="app-screen active onboarding-screen"
                    aria-labelledby="meditateTitle"
                >
                    <button
                        className="back-button onboarding-back"
                        type="button"
                        aria-label="Return to Reduce Anxiety"
                        onClick={() => setScreen('anxiety')}
                    >
                        ←
                    </button>

                    <h1
                        id="meditateTitle"
                        className="onboarding-title"
                    >
                        Meditate
                    </h1>

                    <img
                        src="/images/dancer-pose.png"
                        alt="A person balancing in dancer yoga pose"
                        className="onboarding-illustration"
                    />

                    <p className="onboarding-message">
                        Build a peaceful daily practice with
                        guided moments created for you.
                    </p>

                    <button
                        className="primary-button"
                        type="button"
                        onClick={() => setScreen('focus')}
                    >
                        Next <span aria-hidden="true">→</span>
                    </button>
                </section>
            )}

            {/* Enhance Focus screen */}
            {screen === 'focus' && user && token && (
                <section
                    id="focusScreen"
                    className="app-screen active onboarding-screen"
                    aria-labelledby="focusTitle"
                >
                    <button
                        className="back-button onboarding-back"
                        type="button"
                        aria-label="Return to Meditate"
                        onClick={() => setScreen('meditate')}
                    >
                        ←
                    </button>

                    <h1
                        id="focusTitle"
                        className="onboarding-title"
                    >
                        Enhance Focus
                    </h1>

                    <img
                        src="/images/standing-forward-fold.png"
                        alt="A person practicing standing forward fold yoga"
                        className="onboarding-illustration"
                    />

                    <p className="onboarding-message">
                        Clear away distractions and bring your
                        attention gently back to the present.
                    </p>

                    <button
                        className="primary-button"
                        type="button"
                        onClick={() => setScreen('dashboard')}
                    >
                        Continue <span aria-hidden="true">→</span>
                    </button>
                </section>
            )}

                                    {/* Personal wellness dashboard */}
            {screen === 'dashboard' && user && token && (
                <section
                    id="dashboardScreen"
                    className="app-screen active dashboard-screen"
                    aria-labelledby="dashboardTitle"
                >
                    <header className="dashboard-header">
                        <img
                            src="/images/gently-logo.svg"
                            alt="Gently"
                            className="dashboard-logo"
                        />

                        <button
                            className="logout-button"
                            type="button"
                            disabled={journalLoading}
                            onClick={() => {
                                setUser(null)
                                setToken(null)
                                setError('')
                                setMood('')
                                setReflection('')
                                setJournals([])
                                setEditingId(null)
                                setJournalMessage('')
                                setJournalLoading(false)
                                setScreen('welcome')
                            }}
                        >
                            Log Out
                        </button>
                    </header>

                    <div className="dashboard-welcome">
                        <h1 id="dashboardTitle">
                            Welcome, {user.name.split(' ')[0]}!
                        </h1>
                        <p>
                            Take a moment to reconnect with yourself.
                        </p>
                    </div>

                    <form
                        className="journal-form"
                        onSubmit={handleSaveJournal}
                    >
                        <h2>How are you feeling today?</h2>

                        <div
                            className="mood-options"
                            role="group"
                            aria-label="Select your mood"
                        >
                            {[
                                { value: 'happy', emoji: '😊', label: 'Happy' },
                                { value: 'calm', emoji: '😌', label: 'Calm' },
                                { value: 'neutral', emoji: '😐', label: 'Neutral' },
                                { value: 'sad', emoji: '😢', label: 'Sad' },
                                { value: 'stressed', emoji: '😣', label: 'Stressed' }
                            ].map(option => (
                                <button
                                    key={option.value}
                                    type="button"
                                    className={`mood-button ${mood === option.value ? 'selected' : ''}`}
                                    aria-pressed={mood === option.value}
                                    disabled={journalLoading}
                                    onClick={() => setMood(option.value)}
                                >
                                    <span className="mood-emoji" aria-hidden="true">
                                        {option.emoji}
                                    </span>
                                    <span>{option.label}</span>
                                </button>
                            ))}
                        </div>

                        <label
                            htmlFor="reflection"
                            className="reflection-label"
                        >
                            {editingId ? 'Edit Reflection' : 'Daily Reflection'}
                        </label>

                        <textarea
                            id="reflection"
                            className="reflection-input"
                            placeholder="What's on your mind today?"
                            value={reflection}
                            onChange={event => setReflection(event.target.value)}
                            maxLength={2000}
                            rows={5}
                            disabled={journalLoading}
                            required
                        />

                        <p className="character-count">
                            {reflection.length}/2000
                        </p>

                        {journalMessage && (
                            <p
                                className="journal-message"
                                role="status"
                            >
                                {journalMessage}
                            </p>
                        )}

                        <button
                            className="primary-button"
                            type="submit"
                            disabled={journalLoading}
                        >
                            {journalLoading
                                ? 'Please wait...'
                                : editingId
                                    ? 'Update Reflection'
                                    : 'Save My Reflection'}
                        </button>

                        {editingId && (
                            <button
                                className="secondary-button"
                                type="button"
                                disabled={journalLoading}
                                onClick={handleCancelEdit}
                            >
                                Cancel Editing
                            </button>
                        )}
                    </form>

                    <section
                        className="journal-history"
                        aria-labelledby="journalTitle"
                    >
                        <h2 id="journalTitle">
                            My Wellness Journal
                        </h2>

                        {journalLoading && (
                            <p role="status">Please wait...</p>
                        )}

                        {!journalLoading && journals.length === 0 && (
                            <p className="journal-empty">
                                Your wellness journey starts here.
                                Write your first reflection above.
                            </p>
                        )}

                        {journals.map(entry => (
                            <article
                                key={entry._id}
                                className="journal-card"
                            >
                                <div className="journal-card-header">
                                    <span className="journal-mood">
                                        {{
                                            happy: '😊',
                                            calm: '😌',
                                            neutral: '😐',
                                            sad: '😢',
                                            stressed: '😣'
                                        }[entry.mood]} {entry.mood}
                                    </span>

                                    <time dateTime={entry.createdAt}>
                                        {new Date(entry.createdAt).toLocaleDateString(
                                            'en-US',
                                            {
                                                month: 'short',
                                                day: 'numeric',
                                                year: 'numeric'
                                            }
                                        )}
                                    </time>
                                </div>

                                <p className="journal-reflection">
                                    {entry.reflection}
                                </p>

                                <div className="journal-actions">
                                    <button
                                        type="button"
                                        className="journal-edit-button"
                                        disabled={journalLoading}
                                        onClick={() => handleEditJournal(entry)}
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        className="journal-delete-button"
                                        disabled={journalLoading}
                                        onClick={() => handleDeleteJournal(entry._id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </article>
                        ))}
                    </section>

                    <footer className="dashboard-footer">
                        One gentle moment at a time. 🌿
                    </footer>
                </section>
            )}

        </main>
    )
}

export default App