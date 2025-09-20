import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Menu, X, User, Calendar, Dumbbell, CreditCard, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';

const UserDashboard = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [memberData, setMemberData] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    // Check if member is logged in
    const memberToken = localStorage.getItem('memberToken');
    if (!memberToken) {
      toast.error('Please login first');
      navigate('/login');
      return;
    }
    fetchMemberData();
  }, [navigate]);

  const fetchMemberData = async () => {
    try {
      const memberToken = localStorage.getItem('memberToken');
      
      
      const response = await axios.get('http://localhost:4000/User/get-member', {
        withCredentials: true,
        headers: {
          Authorization: `Bearer ${memberToken}`
        }
      });
      
      setMemberData(response.data.member);
    } catch (error) {
      console.error('Fetch error:', error.response?.data || error);
      if (error.response?.status === 401) {
        toast.error('Session expired. Please login again');
        localStorage.removeItem('memberToken');
        localStorage.removeItem('memberData');
        localStorage.removeItem('isMemberLogin');
        navigate('/login');
      } else {
        toast.error('Error fetching member data');
      }
    }
  };

  const handleLogout = async () => {
    try {
      await axios.post('http://localhost:4000/User/logout', {}, { withCredentials: true });
      localStorage.removeItem('memberToken');
      localStorage.removeItem('memberData');
      localStorage.removeItem('isMemberLogin');
      toast.success('Logged out successfully');
      navigate('/login');
    } catch (error) {
      console.error('Logout error:', error);
      toast.error('Error logging out');
    }
  };

  return (
    <div className="flex h-screen bg-gray-900">
      {/* Hamburger Menu */}
      <div className={`fixed inset-y-0 left-0 z-50 w-64 bg-gray-800 transform transition-transform duration-300 ease-in-out ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <h2 className="text-xl font-bold text-white">Menu</h2>
          <button onClick={() => setIsMenuOpen(false)} className="text-gray-400 hover:text-white">
            <X size={24} />
          </button>
        </div>
        <nav className="mt-4">
          <a href="#" className="flex items-center px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white">
            <User className="mr-3" size={20} />
            Profile
          </a>
          <a href="#" className="flex items-center px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white">
            <Calendar className="mr-3" size={20} />
            Schedule
          </a>
          <a href="#" className="flex items-center px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white">
            <Dumbbell className="mr-3" size={20} />
            Workouts
          </a>
          <a href="#" className="flex items-center px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white">
            <CreditCard className="mr-3" size={20} />
            Payments
          </a>
          <button onClick={handleLogout} className="flex items-center w-full px-4 py-3 text-gray-300 hover:bg-gray-700 hover:text-white">
            <LogOut className="mr-3" size={20} />
            Logout
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        {/* Header */}
        <header className="bg-gray-800 p-4">
          <button onClick={() => setIsMenuOpen(true)} className="text-gray-400 hover:text-white">
            <Menu size={24} />
          </button>
        </header>

        {/* Dashboard Content */}
        <div className="p-6">
          <h1 className="text-2xl font-bold text-white mb-6">Welcome, {memberData?.name}</h1>
          
          {/* Member Details Card */}
          <div className="bg-gray-800 rounded-lg p-6 mb-6 shadow-lg">
            <h2 className="text-xl font-semibold text-white mb-4">Member Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-gray-400">Name</p>
                <p className="text-white">{memberData?.name}</p>
              </div>
              <div>
                <p className="text-gray-400">Email</p>
                <p className="text-white">{memberData?.email}</p>
              </div>
              <div>
                <p className="text-gray-400">Phone</p>
                <p className="text-white">{memberData?.phone}</p>
              </div>
              <div>
                <p className="text-gray-400">Gender</p>
                <p className="text-white">{memberData?.gender}</p>
              </div>
              <div>
                <p className="text-gray-400">Age</p>
                <p className="text-white">{memberData?.age}</p>
              </div>
              <div>
                <p className="text-gray-400">Batch</p>
                <p className="text-white">{memberData?.batch}</p>
              </div>
            </div>
          </div>

          {/* Membership Details Card */}
          <div className="bg-gray-800 rounded-lg p-6 shadow-lg">
            <h2 className="text-xl font-semibold text-white mb-4">Membership Details</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <p className="text-gray-400">Membership Type</p>
                <p className="text-white">{memberData?.membership?.month} Months Plan</p>
              </div>
              <div>
                <p className="text-gray-400">Price</p>
                <p className="text-white">₹{memberData?.membership?.price}</p>
              </div>
              <div>
                <p className="text-gray-400">Joining Date</p>
                <p className="text-white">{new Date(memberData?.joiningdate).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-gray-400">Payment Method</p>
                <p className="text-white">{memberData?.payment}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard; 