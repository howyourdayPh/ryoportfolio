import { useState, useEffect, useRef } from 'react'
import './App.css'
import { Moon, Sun, Facebook, Instagram, Github, BatteryMedium, BatteryLow, BatteryFull, BatteryWarning } from 'lucide-react'

function App() {
  const [darkMode, setDarkMode] = useState(false)
  const [currentTime, setCurrentTime] = useState(new Date())
  const [batteryLevel, setBatteryLevel] = useState(95)
  const [typingText, setTypingText] = useState('')
  const [typingIndex, setTypingIndex] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)
  const [textIndex, setTextIndex] = useState(0)
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [audioStarted, setAudioStarted] = useState(false)

  const texts = ['I Love tech', 'Minsan Mabait Minsan Kupal']

  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
    if (!darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  // Initialize dark mode from system preference
  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true)
      document.documentElement.classList.add('dark')
    }
  }, [])

  // Clock update
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  // Battery simulation (since Battery API is not widely supported)
  useEffect(() => {
    // Simulate battery fluctuation
    const batteryTimer = setInterval(() => {
      setBatteryLevel(prev => {
        const change = Math.random() > 0.5 ? 1 : -1
        const newLevel = prev + change
        return Math.max(0, Math.min(100, newLevel))
      })
    }, 30000)
    return () => clearInterval(batteryTimer)
  }, [])

  // Typing animation
  useEffect(() => {
    const currentText = texts[textIndex]
    const typingSpeed = isDeleting ? 50 : 100
    const pauseTime = isDeleting ? 500 : 2000

    const timeout = setTimeout(() => {
      if (!isDeleting && typingIndex < currentText.length) {
        setTypingText(currentText.slice(0, typingIndex + 1))
        setTypingIndex(typingIndex + 1)
      } else if (!isDeleting && typingIndex >= currentText.length) {
        setTimeout(() => setIsDeleting(true), pauseTime)
      } else if (isDeleting && typingIndex > 0) {
        setTypingText(currentText.slice(0, typingIndex - 1))
        setTypingIndex(typingIndex - 1)
      } else if (isDeleting && typingIndex === 0) {
        setIsDeleting(false)
        setTextIndex((textIndex + 1) % texts.length)
      }
    }, typingSpeed)

    return () => clearTimeout(timeout)
  }, [typingIndex, isDeleting, textIndex])

  // Auto-play audio on user interaction
  useEffect(() => {
    const startAudio = () => {
      if (audioRef.current && !audioStarted) {
        audioRef.current.volume = 0.3
        audioRef.current.play().catch(() => {
          // Audio autoplay blocked, will try on next interaction
        })
        setAudioStarted(true)
      }
    }

    document.addEventListener('click', startAudio)
    document.addEventListener('touchstart', startAudio)

    return () => {
      document.removeEventListener('click', startAudio)
      document.removeEventListener('touchstart', startAudio)
    }
  }, [audioStarted])

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: true,
      hour: 'numeric',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  const getBatteryIcon = () => {
    if (batteryLevel <= 10) return <BatteryWarning className="w-5 h-5 text-red-500" />
    if (batteryLevel <= 30) return <BatteryLow className="w-5 h-5 text-yellow-500" />
    if (batteryLevel <= 70) return <BatteryMedium className="w-5 h-5 text-green-500" />
    return <BatteryFull className="w-5 h-5 text-green-500" />
  }

  return (
    <div className={`min-h-screen w-full flex items-center justify-center transition-colors-smooth ${darkMode ? 'dark bg-[#0f0f1a]' : 'bg-white'}`}>
      {/* Background Audio */}
      <audio
        ref={audioRef}
        src="/background-music.m4a"
        loop
        preload="auto"
      />

      {/* Main Card */}
      <div className="relative w-full max-w-md mx-auto p-6">
        {/* Dark Mode Toggle - Top Right (removed hamburger menu) */}
        <div className="absolute top-4 right-4 flex items-center gap-3">
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            aria-label="Toggle dark mode"
          >
            {darkMode ? (
              <Sun className="w-5 h-5 text-yellow-400" />
            ) : (
              <Moon className="w-5 h-5 text-yellow-500" />
            )}
          </button>
        </div>

        {/* Profile Content */}
        <div className="flex flex-col items-center text-center">
          {/* Avatar with Animated Gradient Border */}
          <div className="relative mb-6">
            <div className="w-32 h-32 rounded-full gradient-border p-1">
              <div className="w-full h-full rounded-full overflow-hidden bg-white dark:bg-gray-900">
                <img
                  src="/profile.jpg"
                  alt="Ryoiji Sakari"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Name with Verified Badge */}
          <div className="flex items-center gap-2 mb-2">
            <h1 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              Ryoiji Sakari
            </h1>
            <div className="w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center">
              <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
          </div>

          {/* Title */}
          <p className="text-sm font-medium tracking-widest text-purple-500 uppercase mb-4">
            Developer
          </p>

          {/* Typing Animation */}
          <div className="h-6 mb-6">
            <p className={`typing-cursor text-sm ${darkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              {typingText}
            </p>
          </div>

          {/* Social Media Icons */}
          <div className="flex items-center gap-6 mb-8">
            <a
              href="https://www.facebook.com/patty0.2424"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-3 rounded-full transition-all hover:scale-110 ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}
            >
              <Facebook className={`w-5 h-5 ${darkMode ? 'text-blue-400' : 'text-blue-600'}`} />
            </a>
            <a
              href="https://www.instagram.com/ptrk_dekupal?igsh=aHhpbTRjZXFzeTVz"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-3 rounded-full transition-all hover:scale-110 ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}
            >
              <Instagram className={`w-5 h-5 ${darkMode ? 'text-pink-400' : 'text-pink-600'}`} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className={`p-3 rounded-full transition-all hover:scale-110 ${darkMode ? 'bg-gray-800 hover:bg-gray-700' : 'bg-gray-100 hover:bg-gray-200'}`}
            >
              <Github className={`w-5 h-5 ${darkMode ? 'text-gray-300' : 'text-gray-700'}`} />
            </a>
          </div>

          {/* Stats */}
          <div className="space-y-4 mb-8">
            <div>
              <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>2007</p>
              <p className={`text-xs uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Year of birth</p>
            </div>
            <div>
              <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>+1M</p>
              <p className={`text-xs uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Likes</p>
            </div>
            <div>
              <p className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>Philippines</p>
              <p className={`text-xs uppercase tracking-wider ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>Location</p>
            </div>
          </div>

          {/* Live Clock */}
          <div className="mb-4">
            <p className={`text-3xl font-mono font-semibold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
              {formatTime(currentTime)}
            </p>
            <p className="text-xs text-green-500 mt-1">120ms</p>
            <p className={`text-xs uppercase tracking-wider mt-1 ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
              PHT (GMT+8)
            </p>
          </div>

          {/* Battery Indicator */}
          <div className={`flex items-center gap-2 px-4 py-2 rounded-full ${darkMode ? 'bg-gray-800' : 'bg-gray-100'}`}>
            {getBatteryIcon()}
            <span className={`text-sm font-medium ${darkMode ? 'text-gray-300' : 'text-gray-700'}`}>
              {batteryLevel}%
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
