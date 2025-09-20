// src/components/Login.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router";
import axios from "axios";
import { ToastContainer, toast } from 'react-toastify';
import Loader from "./Loader";

const Login = () => {
  const [loginType, setLoginType] = useState('gym'); // 'gym' or 'member'
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [gymLoginData, setGymLoginData] = useState({
    email: "",
    password: ""
  });

  const [memberLoginData, setMemberLoginData] = useState({
    phone: "",
    name: ""
  });

  const handleGymLoginChange = (e) => {
    const { name, value } = e.target;
    setGymLoginData({ ...gymLoginData, [name]: value });
  };

  const handleMemberLoginChange = (e) => {
    const { name, value } = e.target;
    setMemberLoginData({ ...memberLoginData, [name]: value });
  };

  const handleGymLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post("http://localhost:4000/auth/login", gymLoginData, { withCredentials: true });
      localStorage.setItem("token", response.data.token);
      localStorage.setItem("user", JSON.stringify(response.data));
      localStorage.setItem('islogin', true);
      toast.success(response.data.message);
      setLoading(false);
      navigate("/Dashboard");
    } catch (err) {
      console.log(err);
      toast.error(err.response?.data?.error || "Login failed");
      setLoading(false);
    }
  };

  const handleMemberLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post("http://localhost:4000/User/login", memberLoginData, { withCredentials: true });
      console.log('Login response:', response.data); // Debug log
      
      if (response.data.token) {
        localStorage.setItem("memberToken", response.data.token);
        localStorage.setItem("memberData", JSON.stringify(response.data.member));
        localStorage.setItem('isMemberLogin', true);
        toast.success(response.data.message);
        setLoading(false);
        navigate("/user-dashboard");
      } else {
        toast.error("No token received from server");
        setLoading(false);
      }
    } catch (err) {
      console.error('Login error:', err.response?.data || err);
      toast.error(err.response?.data?.error || "Login failed");
      setLoading(false);
    }
  };

  if (loading) return <Loader />;

  return (
    <div className="w-full flex items-center justify-center h-screen bg-gray-900">
      <div className="bg-gray-800 p-6 rounded-lg shadow-lg w-full max-w-md">
        <div className="flex justify-center mb-6">
          <div className="bg-gray-700 rounded-lg p-1">
            <button
              onClick={() => setLoginType('gym')}
              className={`px-4 py-2 rounded-md transition-colors ${
                loginType === 'gym'
                  ? 'bg-buttonPrimary text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Gym Login
            </button>
            <button
              onClick={() => setLoginType('member')}
              className={`px-4 py-2 rounded-md transition-colors ${
                loginType === 'member'
                  ? 'bg-buttonPrimary text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Member Login
            </button>
          </div>
        </div>

        <h2 className="text-2xl font-bold text-center text-textPrimary mb-4">
          {loginType === 'gym' ? 'Gym Login' : 'Member Login'}
        </h2>

        {loginType === 'gym' ? (
          <form onSubmit={handleGymLogin}>
            <div className="mb-4">
              <label
                htmlFor="email"
                className="block text-textSecondary text-sm mb-2"
              >
                Email
              </label>
              <input
                name="email"
                type="email"
                className="w-full p-2 rounded border border-borderLight bg-gray-900 text-inputText placeholder-inputPlaceholder focus:outline-none focus:ring-2 focus:ring-inputFocus"
                placeholder="Enter your email"
                value={gymLoginData.email}
                onChange={handleGymLoginChange}
                required
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="password"
                className="block text-textSecondary text-sm mb-2"
              >
                Password
              </label>
              <input
                name="password"
                type="password"
                className="w-full p-2 rounded border border-borderLight bg-gray-900 text-inputText placeholder-inputPlaceholder focus:outline-none focus:ring-2 focus:ring-inputFocus"
                placeholder="Enter your password"
                value={gymLoginData.password}
                onChange={handleGymLoginChange}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-buttonPrimary hover:bg-buttonPrimaryHover text-white font-bold py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-inputFocus"
            >
              Login
            </button>
          </form>
        ) : (
          <form onSubmit={handleMemberLogin}>
            <div className="mb-4">
              <label
                htmlFor="phone"
                className="block text-textSecondary text-sm mb-2"
              >
                Mobile Number
              </label>
              <input
                name="phone"
                type="tel"
                maxLength="10"
                pattern="[0-9]{10}"
                className="w-full p-2 rounded border border-borderLight bg-gray-900 text-inputText placeholder-inputPlaceholder focus:outline-none focus:ring-2 focus:ring-inputFocus"
                placeholder="Enter your mobile number"
                value={memberLoginData.phone}
                onChange={handleMemberLoginChange}
                required
              />
            </div>

            <div className="mb-4">
              <label
                htmlFor="name"
                className="block text-textSecondary text-sm mb-2"
              >
                Name
              </label>
              <input
                name="name"
                type="text"
                className="w-full p-2 rounded border border-borderLight bg-gray-900 text-inputText placeholder-inputPlaceholder focus:outline-none focus:ring-2 focus:ring-inputFocus"
                placeholder="Enter your name"
                value={memberLoginData.name}
                onChange={handleMemberLoginChange}
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-buttonPrimary hover:bg-buttonPrimaryHover text-white font-bold py-2 px-4 rounded focus:outline-none focus:ring-2 focus:ring-inputFocus"
            >
              Login
            </button>
          </form>
        )}
      </div>
      <ToastContainer />
    </div>
  );
};

export default Login;
