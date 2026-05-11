import { useNavigate } from 'react-router-dom';

export default function Navbar() {

  const navigate = useNavigate();

  const handleLogout = () => {

    localStorage.removeItem('token');

    navigate('/');
  };

  return (
    <div className="flex items-center justify-between bg-black text-white px-6 py-4 shadow-lg">

      <h1 className="text-2xl font-bold">
        Task Dashboard
      </h1>

      <button
        onClick={handleLogout}
        className="bg-red-500 px-5 py-2 rounded-xl"
      >
        Logout
      </button>

    </div>
  );
}