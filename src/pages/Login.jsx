import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import API from '../services/api';
import { useAuth } from '../context/AuthContext';

export default function Login() {

  const navigate = useNavigate();

  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {

    try {

      setLoading(true);

      const response = await API.post('/auth/login', {
        email,
        password,
      });

      login(
        response.data.access_token,
        response.data.user
      );

      navigate('/dashboard');

    } catch (error) {

      alert('Invalid credentials');

    } finally {

      setLoading(false);

    }
  };

  return (
    <div className="bg-gray-950 min-h-screen flex items-center justify-center p-6">

      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-10">

        <h1 className="text-4xl font-bold mb-8">
          Login
        </h1>

        <div className="space-y-5">

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border rounded-2xl px-5 py-4 outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border rounded-2xl px-5 py-4 outline-none"
          />

          <button
            onClick={handleLogin}
            className="w-full bg-black text-white py-4 rounded-2xl font-semibold"
          >
            {loading ? 'Loading...' : 'Login'}
          </button>

          <button
            onClick={() => navigate('/register')}
            className="w-full border py-4 rounded-2xl"
          >
            Create Account
          </button>

        </div>

      </div>

    </div>
  );
}