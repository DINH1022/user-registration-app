import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="px-4 py-8 sm:px-0">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-8">
          Welcome to User Registration App
        </h1>
        <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
          A complete user registration system built with NestJS backend and React frontend.
          Sign up to create your account or login if you already have one.
        </p>
        
        <div className="grid md:grid-cols-2 gap-8 max-w-md mx-auto">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">You are new User?</h2>
            <p className="text-gray-600 mb-4">
              Create your account and join our community today.
            </p>
            <Link
              to="/signup"
              className="btn-primary inline-block"
            >
              Sign Up
            </Link>
          </div>
          
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Already have an account?</h2>
            <p className="text-gray-600 mb-4">
              Sign in to access your account and dashboard.
            </p>
            <Link
              to="/login"
              className="btn-secondary inline-block"
            >
              Login
            </Link>
          </div>
        </div>
        
        <div className="mt-12 bg-blue-50 p-6 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Features</h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm text-blue-800">
            <div>✓ Secure user registration</div>
            <div>✓ Email validation</div>
            <div>✓ Password encryption</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home