import { useState } from 'react';
import { LoginForm } from './LoginForm';
import { SignUpForm } from './SignUpForm';

export function AuthScreen() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="w-full max-w-md">
      {/* Logo and Welcome */}
      <div className="text-center mb-8">
        <div className="w-2 h-2 bg-gradient-to-br from-purple-600 to-pink-600 rounded-3xl mx-auto mb-4 flex items-center justify-center">
          {/* <svg
            className="w-12 h-2 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"
            />
          </svg> */}
        </div>
        <h1 className="text-gray-900 mb-2">ConnectHub</h1>
        <p className="text-gray-600">
          {isLogin ? 'Welcome back!' : 'Create your account'}
        </p>
      </div>

      {/* Auth Forms */}
      <div className="bg-white rounded-3xl shadow-xl p-8">
        {isLogin ? <LoginForm /> : <SignUpForm />}

        {/* Toggle between Login/SignUp */}
        <div className="mt-6 text-center">
          <p className="text-gray-600">
            {isLogin ? "Don't have an account? " : 'Already have an account? '}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-purple-600 hover:text-purple-700"
            >
              {isLogin ? 'Sign Up' : 'Log In'}
            </button>
          </p>
        </div>
      </div>

      {/* Terms */}
      <p className="text-center text-gray-500 text-xs mt-6 px-4">
        By continuing, you agree to our Terms of Service and Privacy Policy
      </p>
    </div>
  );
}
