import { useState } from 'react';

import { useNavigate } from 'react-router-dom';

import API from '../services/api';

export default function Register() {

  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {

    try {

      await API.post('/auth/register', {
        username,
        email,
        password,
      });

      alert('Registration successful');

      navigate('/');

    } catch (error) {

      alert(error.response.data.message);

    }
  };

  return (
    <div className="bg-gray-950 min-h-screen flex items-center justify-center p-6">

      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-md p-10">

        <h1 className="text-4xl font-bold mb-8">
          Register
        </h1>

        <div className="space-y-5">

          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full border rounded-2xl px-5 py-4 outline-none"
          />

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
            onClick={handleRegister}
            className="w-full bg-black text-white py-4 rounded-2xl font-semibold"
          >
            Register
          </button>

        </div>

      </div>

    </div>
  );
}