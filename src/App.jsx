import { useState } from 'react'
import './App.css'

function App() {
  const [showLoginModal, setShowLoginModal] = useState(false)
  const [showRegisterModal, setShowRegisterModal] = useState(false)
  const [loginType, setLoginType] = useState(null)
  const [registerType, setRegisterType] = useState(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <span className="text-3xl">🥗</span>
            <span className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              Nutrilicious
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex gap-10 items-center">
            <a href="#home" className="text-gray-600 hover:text-green-600 font-medium transition duration-300">Home</a>
            <a href="#recipes" className="text-gray-600 hover:text-green-600 font-medium transition duration-300">Recipes</a>
            <a href="#experts" className="text-gray-600 hover:text-green-600 font-medium transition duration-300">Experts</a>
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex gap-3 items-center">
            <button 
              onClick={() => {
                setShowLoginModal(true)
                setLoginType(null)
              }}
              className="text-green-600 px-6 py-2.5 rounded-full hover:bg-green-50 transition duration-300 font-semibold text-sm border border-green-600"
            >
              Login
            </button>
            <button 
              onClick={() => {
                setShowRegisterModal(true)
                setRegisterType(null)
              }}
              className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-6 py-2.5 rounded-full hover:shadow-lg hover:shadow-green-200 transition duration-300 font-semibold text-sm"
            >
              Register
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-700 text-2xl"
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 py-4 px-4">
            <div className="flex flex-col gap-3">
              <a href="#home" className="text-gray-600 hover:text-green-600 font-medium py-2">Home</a>
              <a href="#recipes" className="text-gray-600 hover:text-green-600 font-medium py-2">Recipes</a>
              <a href="#experts" className="text-gray-600 hover:text-green-600 font-medium py-2">Experts</a>
              <button 
                onClick={() => {
                  setShowLoginModal(true)
                  setLoginType(null)
                  setMobileMenuOpen(false)
                }}
                className="text-green-600 px-4 py-2.5 rounded-full hover:bg-green-50 transition duration-300 font-semibold border border-green-600 w-full"
              >
                Login
              </button>
              <button 
                onClick={() => {
                  setShowRegisterModal(true)
                  setRegisterType(null)
                  setMobileMenuOpen(false)
                }}
                className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-4 py-2.5 rounded-full hover:shadow-lg transition duration-300 font-semibold w-full"
              >
                Register
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* LOGIN MODAL */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in duration-300">
            {/* Close Button */}
            <button
              onClick={() => setShowLoginModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
            >
              ✕
            </button>

            {!loginType ? (
              // User Type Selection
              <div className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">Welcome Back</h2>
                <p className="text-gray-600 text-center mb-8">Choose your account type to login</p>
                
                <div className="space-y-4">
                  {/* Parent Login */}
                  <button
                    onClick={() => setLoginType('parent')}
                    className="w-full p-4 border-2 border-green-200 hover:border-green-600 hover:bg-green-50 rounded-xl transition duration-300 text-left group"
                  >
                    <div className="text-3xl mb-2">👨‍👩‍👧‍👦</div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-green-600">Parent</h3>
                    <p className="text-sm text-gray-600">Access meal plans for your children</p>
                  </button>

                  {/* Nutritionist Login */}
                  <button
                    onClick={() => setLoginType('nutritionist')}
                    className="w-full p-4 border-2 border-blue-200 hover:border-blue-600 hover:bg-blue-50 rounded-xl transition duration-300 text-left group"
                  >
                    <div className="text-3xl mb-2">👨‍⚕️</div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600">Nutritionist</h3>
                    <p className="text-sm text-gray-600">Verify and manage meal plans</p>
                  </button>

                  {/* Admin Login */}
                  <button
                    onClick={() => setLoginType('admin')}
                    className="w-full p-4 border-2 border-purple-200 hover:border-purple-600 hover:bg-purple-50 rounded-xl transition duration-300 text-left group"
                  >
                    <div className="text-3xl mb-2">⚙️</div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-purple-600">Admin</h3>
                    <p className="text-sm text-gray-600">Manage platform and users</p>
                  </button>
                </div>

                <button
                  onClick={() => setShowLoginModal(false)}
                  className="w-full mt-6 py-2 text-gray-600 hover:text-gray-900 font-medium"
                >
                  Close
                </button>
              </div>
            ) : (
              // Login Form
              <div className="p-8">
                <button
                  onClick={() => setLoginType(null)}
                  className="text-gray-600 hover:text-gray-900 mb-6 font-medium"
                >
                  ← Back
                </button>

                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {loginType === 'parent' && 'Parent Login'}
                  {loginType === 'nutritionist' && 'Nutritionist Login'}
                  {loginType === 'admin' && 'Admin Login'}
                </h2>

                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-2.5 rounded-lg hover:shadow-lg transition duration-300 font-semibold mt-6"
                  >
                    Login
                  </button>

                  <div className="text-center mt-4">
                    <span className="text-gray-600">Don't have an account? </span>
                    <button
                      type="button"
                      onClick={() => {
                        setShowLoginModal(false)
                        setShowRegisterModal(true)
                        setRegisterType(loginType)
                      }}
                      className="text-green-600 font-semibold hover:text-green-700"
                    >
                      Register
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* REGISTER MODAL */}
      {showRegisterModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-in fade-in zoom-in duration-300">
            {/* Close Button */}
            <button
              onClick={() => setShowRegisterModal(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-2xl"
            >
              ✕
            </button>

            {!registerType ? (
              // User Type Selection
              <div className="p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-2 text-center">Create Account</h2>
                <p className="text-gray-600 text-center mb-8">Choose your account type to get started</p>
                
                <div className="space-y-4">
                  {/* Parent Register */}
                  <button
                    onClick={() => setRegisterType('parent')}
                    className="w-full p-4 border-2 border-green-200 hover:border-green-600 hover:bg-green-50 rounded-xl transition duration-300 text-left group"
                  >
                    <div className="text-3xl mb-2">👨‍👩‍👧‍👦</div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-green-600">Parent</h3>
                    <p className="text-sm text-gray-600">Create profiles for your children</p>
                  </button>

                  {/* Nutritionist Register */}
                  <button
                    onClick={() => setRegisterType('nutritionist')}
                    className="w-full p-4 border-2 border-blue-200 hover:border-blue-600 hover:bg-blue-50 rounded-xl transition duration-300 text-left group"
                  >
                    <div className="text-3xl mb-2">👨‍⚕️</div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600">Nutritionist</h3>
                    <p className="text-sm text-gray-600">Join our expert team</p>
                  </button>

                  {/* Admin Register */}
                  <button
                    onClick={() => setRegisterType('admin')}
                    className="w-full p-4 border-2 border-purple-200 hover:border-purple-600 hover:bg-purple-50 rounded-xl transition duration-300 text-left group"
                  >
                    <div className="text-3xl mb-2">⚙️</div>
                    <h3 className="text-lg font-bold text-gray-900 group-hover:text-purple-600">Admin</h3>
                    <p className="text-sm text-gray-600">Manage the platform</p>
                  </button>
                </div>

                <button
                  onClick={() => setShowRegisterModal(false)}
                  className="w-full mt-6 py-2 text-gray-600 hover:text-gray-900 font-medium"
                >
                  Close
                </button>
              </div>
            ) : (
              // Registration Form
              <div className="p-8">
                <button
                  onClick={() => setRegisterType(null)}
                  className="text-gray-600 hover:text-gray-900 mb-6 font-medium"
                >
                  ← Back
                </button>

                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  {registerType === 'parent' && 'Parent Registration'}
                  {registerType === 'nutritionist' && 'Nutritionist Registration'}
                  {registerType === 'admin' && 'Admin Registration'}
                </h2>

                <form className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                    <input
                      type="email"
                      placeholder="your@email.com"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  {registerType === 'nutritionist' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">License Number</label>
                      <input
                        type="text"
                        placeholder="Your license number"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                  )}

                  {registerType === 'parent' && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Number of Children</label>
                      <input
                        type="number"
                        min="1"
                        placeholder="How many children?"
                        className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                      />
                    </div>
                  )}

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Confirm Password</label>
                    <input
                      type="password"
                      placeholder="••••••••"
                      className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-green-600 to-emerald-600 text-white py-2.5 rounded-lg hover:shadow-lg transition duration-300 font-semibold mt-6"
                  >
                    Create Account
                  </button>

                  <div className="text-center mt-4">
                    <span className="text-gray-600">Already have an account? </span>
                    <button
                      type="button"
                      onClick={() => {
                        setShowRegisterModal(false)
                        setShowLoginModal(true)
                        setLoginType(registerType)
                      }}
                      className="text-green-600 font-semibold hover:text-green-700"
                    >
                      Login
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {/* HERO SECTION */}
      <section id="home" className="relative overflow-hidden py-24 px-4 sm:py-32">
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-emerald-50 to-blue-50 -z-10"></div>
        <div className="absolute top-20 right-10 w-72 h-72 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -z-10 animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-72 h-72 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 -z-10 animate-pulse"></div>
        
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-6">
            🌟 Welcome to Healthier Childhood
          </span>
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Personalized <span className="bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">Nutrition</span> for Your Child
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
            AI-powered meal plans crafted by certified nutritionists and pediatricians. Give your child the gift of healthy eating habits that last a lifetime.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => {
                setShowRegisterModal(true)
                setRegisterType('parent')
              }}
              className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-full hover:shadow-xl hover:shadow-green-300 transition duration-300 font-bold text-lg">
              🚀 Get Started Now
            </button>
            <button className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-full hover:bg-green-50 transition duration-300 font-bold text-lg">
              📋 View Sample Plan
            </button>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold mb-4">
              ✨ Simple Process
            </span>
            <h2 className="text-5xl font-bold text-gray-900 mb-4">How It Works in 3 Steps</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">Get personalized nutrition plans for your child in just minutes</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="group relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600 to-emerald-600 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-300"></div>
              <div className="relative bg-gradient-to-br from-blue-50 to-blue-100 p-8 rounded-2xl border border-blue-200 hover:border-blue-300 transition duration-300">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-600 text-white rounded-xl text-3xl mb-6">
                  👤
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Create Profile</h3>
                <p className="text-gray-700 leading-relaxed">
                  Tell us about your child's age, dietary preferences, and allergies in just 5 minutes.
                </p>
                <div className="mt-4 pt-4 border-t border-blue-200">
                  <p className="text-blue-600 font-semibold text-sm">Step 1</p>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="group relative md:translate-y-6">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-emerald-600 to-green-600 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-300"></div>
              <div className="relative bg-gradient-to-br from-emerald-50 to-emerald-100 p-8 rounded-2xl border border-emerald-200 hover:border-emerald-300 transition duration-300">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-600 text-white rounded-xl text-3xl mb-6">
                  🤖
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Get AI Plan</h3>
                <p className="text-gray-700 leading-relaxed">
                  Our intelligent AI generates personalized weekly meal plans verified by nutrition experts.
                </p>
                <div className="mt-4 pt-4 border-t border-emerald-200">
                  <p className="text-emerald-600 font-semibold text-sm">Step 2</p>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="group relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-2xl blur opacity-0 group-hover:opacity-20 transition duration-300"></div>
              <div className="relative bg-gradient-to-br from-purple-50 to-purple-100 p-8 rounded-2xl border border-purple-200 hover:border-purple-300 transition duration-300">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-600 text-white rounded-xl text-3xl mb-6">
                  🍽️
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Cook & Track</h3>
                <p className="text-gray-700 leading-relaxed">
                  Follow easy, delicious recipes and track nutrition. Watch your child thrive every day!
                </p>
                <div className="mt-4 pt-4 border-t border-purple-200">
                  <p className="text-purple-600 font-semibold text-sm">Step 3</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED FUN RECIPES */}
      <section id="recipes" className="py-24 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-orange-100 text-orange-700 rounded-full text-sm font-semibold mb-4">
              🍳 Delicious Recipes
            </span>
            <h2 className="text-5xl font-bold text-gray-900 mb-4">Featured Fun Recipes</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">Designed by nutritionists, loved by kids</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Recipe Card 1 */}
            <div className="group overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-2xl transition duration-300 transform hover:scale-105">
              <div className="relative h-52 bg-gradient-to-br from-orange-300 via-orange-400 to-red-400 flex items-center justify-center overflow-hidden">
                <span className="text-8xl group-hover:scale-110 transition duration-300">🍰</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Ragi Jelly Cake</h3>
                <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                  Delicious finger millet cake made with jaggery and pure ghee. Perfect for strong bones!
                </p>
                <div className="flex gap-4 text-gray-600 mb-6 text-sm">
                  <span className="flex items-center gap-1">⏱️ 20 mins</span>
                  <span className="flex items-center gap-1">👧 Age 2+</span>
                </div>
                <button className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white py-3 rounded-lg hover:shadow-lg transition duration-300 font-semibold">
                  View Recipe →
                </button>
              </div>
            </div>

            {/* Recipe Card 2 */}
            <div className="group overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-2xl transition duration-300 transform hover:scale-105">
              <div className="relative h-52 bg-gradient-to-br from-amber-300 via-amber-400 to-yellow-400 flex items-center justify-center overflow-hidden">
                <span className="text-8xl group-hover:scale-110 transition duration-300">🍪</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Whole Wheat Biscuits</h3>
                <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                  Nutritious homemade biscuits with zero refined sugar. Crunchy, tasty, and wholesome!
                </p>
                <div className="flex gap-4 text-gray-600 mb-6 text-sm">
                  <span className="flex items-center gap-1">⏱️ 25 mins</span>
                  <span className="flex items-center gap-1">👶 Age 1+</span>
                </div>
                <button className="w-full bg-gradient-to-r from-amber-500 to-yellow-500 text-white py-3 rounded-lg hover:shadow-lg transition duration-300 font-semibold">
                  View Recipe →
                </button>
              </div>
            </div>

            {/* Recipe Card 3 */}
            <div className="group overflow-hidden rounded-2xl bg-white shadow-md hover:shadow-2xl transition duration-300 transform hover:scale-105">
              <div className="relative h-52 bg-gradient-to-br from-yellow-300 via-yellow-400 to-orange-300 flex items-center justify-center overflow-hidden">
                <span className="text-8xl group-hover:scale-110 transition duration-300">🥛</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">Golden Milk Smoothie</h3>
                <p className="text-gray-600 mb-4 leading-relaxed text-sm">
                  Turmeric-infused milk smoothie with natural ingredients. Immunity booster for your little one!
                </p>
                <div className="flex gap-4 text-gray-600 mb-6 text-sm">
                  <span className="flex items-center gap-1">⏱️ 10 mins</span>
                  <span className="flex items-center gap-1">👧 Age 3+</span>
                </div>
                <button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white py-3 rounded-lg hover:shadow-lg transition duration-300 font-semibold">
                  View Recipe →
                </button>
              </div>
            </div>
          </div>

          <div className="text-center mt-16">
            <button className="bg-gradient-to-r from-green-600 to-emerald-600 text-white px-8 py-4 rounded-full hover:shadow-xl hover:shadow-green-300 transition duration-300 font-bold text-lg">
              🍳 Explore All Recipes
            </button>
          </div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section id="experts" className="py-24 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-semibold mb-4">
              ✔️ Why Parents Trust Us
            </span>
            <h2 className="text-5xl font-bold text-gray-900 mb-4">Backed by Experts</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">Science-backed nutrition guidance you can trust</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {/* Trust Item 1 */}
            <div className="flex gap-6 p-6 rounded-xl bg-gradient-to-br from-green-50 to-green-100 border border-green-200 hover:border-green-300 transition duration-300">
              <div className="text-5xl flex-shrink-0">👨‍⚕️</div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Nutritionist Approved</h3>
                <p className="text-gray-700 leading-relaxed">
                  Every meal plan verified by certified nutritionists with 15+ years of expertise.
                </p>
              </div>
            </div>

            {/* Trust Item 2 */}
            <div className="flex gap-6 p-6 rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200 hover:border-blue-300 transition duration-300">
              <div className="text-5xl flex-shrink-0">👨‍⚕️</div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Pediatrician Guided</h3>
                <p className="text-gray-700 leading-relaxed">
                  All recommendations follow WHO and pediatric guidelines for optimal development.
                </p>
              </div>
            </div>

            {/* Trust Item 3 */}
            <div className="flex gap-6 p-6 rounded-xl bg-gradient-to-br from-purple-50 to-purple-100 border border-purple-200 hover:border-purple-300 transition duration-300">
              <div className="text-5xl flex-shrink-0">🤖</div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">AI Powered</h3>
                <p className="text-gray-700 leading-relaxed">
                  Smart algorithms learn preferences and improve recommendations over time.
                </p>
              </div>
            </div>
          </div>

          {/* Testimonials */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Testimonial 1 */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 hover:border-green-300 transition duration-300">
              <div className="flex gap-1 mb-4">
                <span className="text-2xl">⭐</span>
                <span className="text-2xl">⭐</span>
                <span className="text-2xl">⭐</span>
                <span className="text-2xl">⭐</span>
                <span className="text-2xl">⭐</span>
              </div>
              <p className="text-gray-700 mb-4 italic text-lg leading-relaxed">
                "My daughter went from refusing vegetables to asking for them! Nutrilicious made healthy eating fun and stress-free for our family."
              </p>
              <div>
                <p className="font-bold text-gray-900">Priya Sharma</p>
                <p className="text-green-600 text-sm">Mother of 4-year-old</p>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="p-8 rounded-2xl bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200 hover:border-blue-300 transition duration-300">
              <div className="flex gap-1 mb-4">
                <span className="text-2xl">⭐</span>
                <span className="text-2xl">⭐</span>
                <span className="text-2xl">⭐</span>
                <span className="text-2xl">⭐</span>
                <span className="text-2xl">⭐</span>
              </div>
              <p className="text-gray-700 mb-4 italic text-lg leading-relaxed">
                "As a pediatrician, I recommend Nutrilicious to all my patients. Science-backed, practical, and genuinely helpful for busy parents."
              </p>
              <div>
                <p className="font-bold text-gray-900">Dr. Ramesh Patel</p>
                <p className="text-blue-600 text-sm">Pediatrician, Mumbai</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="relative overflow-hidden py-24 px-4">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 -z-10"></div>
        <div className="absolute top-10 right-20 w-96 h-96 bg-white rounded-full mix-blend-multiply filter blur-3xl opacity-10 -z-10 animate-pulse"></div>
        
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-white mb-6 leading-tight">
            Ready to Transform Your Child's Nutrition?
          </h2>
          <p className="text-xl text-green-50 mb-12 opacity-95">
            Join 10,000+ families creating healthy, happy kids with personalized nutrition plans
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => {
                setShowRegisterModal(true)
                setRegisterType('parent')
              }}
              className="bg-white text-green-600 px-8 py-4 rounded-full hover:bg-green-50 transition duration-300 font-bold text-lg shadow-lg hover:shadow-xl">
              👧 Create Child Profile
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full hover:bg-white hover:bg-opacity-10 transition duration-300 font-bold text-lg">
              📋 Get Meal Plan Now
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-gray-300 py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🥗</span>
              <h3 className="text-white font-bold text-lg">Nutrilicious</h3>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Making personalized nutrition accessible to every child. Healthy habits start here.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Product</h4>
            <ul className="text-sm space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">How It Works</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Recipes</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Meal Plans</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Pricing</a></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Company</h4>
            <ul className="text-sm space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">About Us</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Blog</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Careers</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Contact</a></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-wider">Legal</h4>
            <ul className="text-sm space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Terms of Service</a></li>
              <li><a href="#" className="text-gray-400 hover:text-white transition duration-300">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-sm">© 2026 Nutrilicious. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-white transition duration-300 text-sm">Facebook</a>
            <a href="#" className="text-gray-400 hover:text-white transition duration-300 text-sm">Instagram</a>
            <a href="#" className="text-gray-400 hover:text-white transition duration-300 text-sm">Twitter</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App