import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

interface FeatureCardProps {
  icon: string
  title: string
  description: string
}

interface SocialLinkProps {
  href: string
  icon: string
  label: string
}

function App() {
  const [count, setCount] = useState(0)

  const features: FeatureCardProps[] = [
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Experience blazing fast development with Vite\'s instant HMR and optimized builds.'
    },
    {
      icon: '🎨',
      title: 'Modern Styling',
      description: 'Built with Tailwind CSS for rapid UI development and beautiful designs.'
    },
    {
      icon: '🔷',
      title: 'TypeScript Ready',
      description: 'Full TypeScript support for better developer experience and type safety.'
    },
    {
      icon: '⚛️',
      title: 'React Powered',
      description: 'Leverage the power of React with hooks and modern component architecture.'
    }
  ]

  const socialLinks: SocialLinkProps[] = [
    { href: 'https://github.com/', icon: 'github', label: 'GitHub' },
    { href: 'https://twitter.com/', icon: 'twitter', label: 'Twitter' },
    { href: 'https://linkedin.com/', icon: 'linkedin', label: 'LinkedIn' },
    { href: 'https://discord.com/', icon: 'discord', label: 'Discord' }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-white/70 dark:bg-gray-900/70 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <img src={viteLogo} className="h-8 w-8" alt="Vite Logo" />
              <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                ModernSite
              </span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#features" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Features</a>
              <a href="#demo" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Demo</a>
              <a href="#social" className="text-gray-700 dark:text-gray-300 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">Connect</a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex justify-center mb-8">
            <div className="relative">
              <img src={heroImg} className="w-32 h-32 animate-float" alt="Hero" />
              <img src={reactLogo} className="absolute top-0 right-0 w-16 h-16 animate-spin-slow" alt="React" />
              <img src={viteLogo} className="absolute bottom-0 left-0 w-12 h-12 animate-pulse" alt="Vite" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
            Build Faster with Modern Tech
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto">
            A cutting-edge website template built with React, TypeScript, Vite, and Tailwind CSS. 
            Experience the future of web development today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300">
              Get Started
            </button>
            <button className="px-8 py-4 border-2 border-purple-600 text-purple-600 dark:text-purple-400 rounded-full font-semibold hover:bg-purple-600 hover:text-white transition-all duration-300">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-white/50 dark:bg-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-16 text-gray-900 dark:text-white">
            Why Choose This Stack?
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="group p-6 bg-white dark:bg-gray-900 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Demo Section */}
      <section id="demo" className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 text-gray-900 dark:text-white">
            Interactive Counter Demo
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-10">
            See React state management in action with this simple counter example.
          </p>
          
          <div className="bg-white dark:bg-gray-900 rounded-3xl p-10 shadow-2xl inline-block">
            <div className="text-6xl font-bold text-purple-600 dark:text-purple-400 mb-6 font-mono">
              {count}
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={() => setCount(count - 1)}
                className="px-6 py-3 bg-red-500 text-white rounded-full font-semibold hover:bg-red-600 hover:scale-105 transition-all duration-300"
              >
                Decrease
              </button>
              <button
                onClick={() => setCount(count + 1)}
                className="px-6 py-3 bg-green-500 text-white rounded-full font-semibold hover:bg-green-600 hover:scale-105 transition-all duration-300"
              >
                Increase
              </button>
            </div>
            <button
              onClick={() => setCount(0)}
              className="mt-4 px-6 py-2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
            >
              Reset
            </button>
          </div>
        </div>
      </section>

      {/* Social Section */}
      <section id="social" className="py-20 px-4 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4 text-white">
            Connect With Us
          </h2>
          <p className="text-xl text-purple-100 mb-10">
            Join our community and stay updated
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            {socialLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-white/20 backdrop-blur-sm text-white rounded-full hover:bg-white/30 hover:scale-105 transition-all duration-300"
              >
                <span className="text-xl">{link.icon === 'github' ? '🐙' : link.icon === 'twitter' ? '🐦' : link.icon === 'linkedin' ? '💼' : '💬'}</span>
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-4 bg-gray-900 dark:bg-black">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            © 2024 ModernSite. Built with ⚡ Vite, ⚛️ React, 📘 TypeScript, and 🎨 Tailwind CSS
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
