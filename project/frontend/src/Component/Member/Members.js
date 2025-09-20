// // // src/components/Members.js


// import React, { useState, useEffect } from "react";
// import Card from "./Card";
// import Loader from "../Loader";
// import ConfirmationAlert from "../ConfirmationAlert"; // Import the confirmation alert component
// import axios from "axios";
// import { ToastContainer, toast } from "react-toastify";
// import { useNavigate } from "react-router";
// import { ArrowLeft } from "lucide-react";

// const Members = () => {
//   const [members, setMembers] = useState([]);
//   const [filteredMembers, setFilteredMembers] = useState([]);
//   const [searchText, setSearchText] = useState("");
//   const [loading, setLoading] = useState(true);
//   const [isAlertOpen, setIsAlertOpen] = useState(false);
//   const [memberToDelete, setMemberToDelete] = useState(null);
//   const [count, setCount] = useState(0);
//   const navigate = useNavigate();

//   // Fetch all members from API
//   useEffect(() => {
//     const fetchMembers = async () => {
//       try {
//         const res = await axios.get("http://localhost:4000/members/get-members", {
//           withCredentials: true,
//         });
//         // toast.success(res.data.message);
//         setMembers(res.data.members);
//         setFilteredMembers(res.data.members);
//         setCount(res.data.count);
//         setLoading(false);
//       } catch (error) {
//         toast.error("Failed to fetch members");
//         setLoading(false);
//       }
//     };

//     fetchMembers();
//   }, []);

//   // Filter members based on search text
//   useEffect(() => {
//     if (searchText.trim() === "") {
//       setFilteredMembers(members);
//     } else {
//       const lowercasedSearch = searchText.toLowerCase();
//       const filtered = members.filter((member) => {
//         return (
//           member.name.toLowerCase().includes(lowercasedSearch) ||
//           member.email.toLowerCase().includes(lowercasedSearch) ||
//           member.phone.toString().includes(searchText)
//         );
//       });
//       setFilteredMembers(filtered);
//     }
//   }, [searchText, members]);

//   // Handle search input
//   const handleSearch = (query) => {
//     setSearchText(query);
//   };



//   // Handle card click for member details page
//   const handleCardClick = (member) => {
//     navigate(`/member/${member._id}`);
//   };


//   // Open confirmation alert
//   const confirmDelete = (id) => {
//     setMemberToDelete(id);
//     setIsAlertOpen(true);
//   };

//   // Handle member deletion
//   const handleDelete = async () => {
//     try {
//       const res = await axios.delete(
//         `http://localhost:4000/members/delete-member/${memberToDelete}`,
//         {
//           withCredentials: true,
//         }
//       );
//       const updatedMembers = members.filter((member) => member._id !== memberToDelete);
//       setMembers(updatedMembers);
//       setFilteredMembers(updatedMembers);
//       toast.success(res.data.message);
//       setIsAlertOpen(false); // Close the confirmation alert
//       setMemberToDelete(null);
//     } catch (error) {
//       toast.error("Failed to delete member");
//     }
//   };

//   if (loading) return <Loader />;

//   return (
//     <div className="p-4 h-full">
//       <div className='mb-4'>
//         <button
//           onClick={() => window.history.back()}
//           className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring focus:ring-blue-500 transition duration-300"
//         >
//           <ArrowLeft size={20} />
//           <span>Go Back</span>
//         </button>
//       </div>
//       {/* Search Box */}
//       <div className="flex flex-col md:flex-row items-center justify-between mb-4">
//         <div className="pb-4 md:pr-5 w-full md:w-1/3 flex items-center gap-y-4">
//           <input
//             onChange={(e) => handleSearch(e.target.value)}
//             type="text"
//             placeholder="Search by name, email, or phone"
//             className="px-4 py-2 rounded bg-gray-800 text-white w-full focus:outline-none"
//           />
//         </div>

//         <div>
//           <p className="text-xl text-textPrimary">Total members: {count}</p>
//         </div>
//       </div>

//       {/* Cards Grid */}
//       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
//         {filteredMembers.map((member) => (
//           <div key={member._id} onClick={() => handleCardClick(member)}>
//             <Card
//               member={member}
//               onDelete={() => confirmDelete(member._id)} // Open confirmation dialog
//             />
//           </div>
//         ))}
//         {filteredMembers.length === 0 && (
//           <p className="text-center text-gray-500 col-span-full">
//             No members found.
//           </p>
//         )}

//       </div>

//       {/* Confirmation Alert */}
//       <ConfirmationAlert
//         isOpen={isAlertOpen}
//         onClose={() => setIsAlertOpen(false)} // Close confirmation dialog
//         onConfirm={handleDelete} // Perform delete action
//       />
//       <ToastContainer />
//     </div>
//   );
// };

// export default Members;



import React, { useState, useEffect } from "react";
import Card from "./Card";
import Loader from "../Loader";
import ConfirmationAlert from "../ConfirmationAlert";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router";
import { ArrowLeft, Filter, X } from "lucide-react";
import DatePicker from "react-datepicker"; // Install react-datepicker for date selection
import "react-datepicker/dist/react-datepicker.css";

const Members = () => {
  const [members, setMembers] = useState([]);
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(true);
  const [isAlertOpen, setIsAlertOpen] = useState(false);
  const [memberToDelete, setMemberToDelete] = useState(null);
  const [count, setCount] = useState(0);
  const [isFilterOpen, setIsFilterOpen] = useState(false); // Filter menu state
  const [filterOption, setFilterOption] = useState("today");
  const [specificDate, setSpecificDate] = useState(new Date());
  const [dateRange, setDateRange] = useState([new Date(), new Date()]);
  const [startDate, endDate] = dateRange;
  const [clrbtn, setClrbtn] = useState(false);

  const navigate = useNavigate();

  // Fetch all members from API
  useEffect(() => {
    const fetchMembers = async () => {
      try {
        const res = await axios.get("http://localhost:4000/members/get-members", {
          withCredentials: true,
        });
        setMembers(res.data.members);
        setFilteredMembers(res.data.members);
        setCount(res.data.count);
        setLoading(false);
      } catch (error) {
        toast.error("Failed to fetch members");
        setLoading(false);
      }
    };

    fetchMembers();
  }, []);

  // Filter members based on search text
  useEffect(() => {
    if (searchText.trim() === "") {
      setFilteredMembers(members);
    } else {
      const lowercasedSearch = searchText.toLowerCase();
      const filtered = members.filter((member) => {
        return (
          member.name.toLowerCase().includes(lowercasedSearch) ||
          member.email.toLowerCase().includes(lowercasedSearch) ||
          member.phone.toString().includes(searchText)
        );
      });
      setFilteredMembers(filtered);
      setCount(filtered.length);
    }
  }, [searchText, members]);


  // Handle search input
  const handleSearch = (query) => {
    setSearchText(query);
  };

  //   // Handle card click for member details page
  const handleCardClick = (member) => {
    navigate(`/member/${member._id}`);
  };


  //   // Open confirmation alert
  const confirmDelete = (id) => {
    setMemberToDelete(id);
    setIsAlertOpen(true);
  };

  //   // Handle member deletion
  const handleDelete = async () => {
    try {
      const res = await axios.delete(
        `http://localhost:4000/members/delete-member/${memberToDelete}`,
        {
          withCredentials: true,
        }
      );
      const updatedMembers = members.filter((member) => member._id !== memberToDelete);
      setMembers(updatedMembers);
      setFilteredMembers(updatedMembers);
      toast.success(res.data.message);
      setIsAlertOpen(false); // Close the confirmation alert
      setMemberToDelete(null);
    } catch (error) {
      toast.error("Failed to delete member");
    }
  };



  // Handle filter logic
  const applyFilter = () => {
    const now = new Date();
    let filtered;

    switch (filterOption) {
      case "today":
        filtered = members.filter(
          (member) =>
            new Date(member.joiningdate).toDateString() === now.toDateString()
        );
        break;
      case "week":
        const weekStart = new Date(
          now.setDate(now.getDate() - now.getDay())
        ).setHours(0, 0, 0, 0);
        const weekEnd = new Date(
          now.setDate(now.getDate() + (6 - now.getDay()))
        ).setHours(23, 59, 59, 999);
        filtered = members.filter((member) => {
          const joinDate = new Date(member.joiningdate).getTime();
          return joinDate >= weekStart && joinDate <= weekEnd;
        });
        break;
      case "month":
        const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);
        filtered = members.filter((member) => {
          const joinDate = new Date(member.joiningdate);
          return joinDate >= monthStart && joinDate <= monthEnd;
        });
        break;
      case "year":
        const yearStart = new Date(now.getFullYear(), 0, 1);
        const yearEnd = new Date(now.getFullYear(), 11, 31);
        filtered = members.filter((member) => {
          const joinDate = new Date(member.joiningdate);
          return joinDate >= yearStart && joinDate <= yearEnd;
        });
        break;
      case "date":
        filtered = members.filter(
          (member) =>
            new Date(member.joiningdate).toDateString() ===
            specificDate.toDateString()
        );
        break;
      case "range":
        filtered = members.filter((member) => {
          const joinDate = new Date(member.joiningdate);
          return joinDate >= startDate && joinDate <= endDate;
        });
        break;
      default:
        filtered = members;
    }

    setFilteredMembers(filtered);
    setCount(filtered.length);
    setClrbtn(true);
    setIsFilterOpen(false);
  };

  const handleclearFilter = () => {
    setFilteredMembers(members);
    setIsFilterOpen(false);
    setCount(members.length);
    setClrbtn(false);
  };

  if (loading) return <Loader />;

  return (
    <div className="p-4 h-full ">
      <div className="mb-4 flex justify-between items-center">

        {/* Go Back Button */}
        <button
          onClick={() => window.history.back()}
          className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring focus:ring-blue-500 transition duration-300"
        >
          <ArrowLeft size={20} />
          <span>Go Back</span>
        </button>

        {/* Filter Button */}
        <button
          onClick={() => setIsFilterOpen(!isFilterOpen)}
          className="flex items-center gap-2 px-4 py-2 bg-gray-800 text-white rounded-md hover:bg-gray-700 focus:outline-none focus:ring focus:ring-blue-500 transition duration-300"
        >
          <Filter size={20} />
          <span>Filter</span>
        </button>


      </div>

      {/* Search Box */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-4">
        <div className="pb-4 md:pr-5 w-full md:w-1/3 flex items-center gap-y-4">
          <input
            onChange={(e) => handleSearch(e.target.value)}
            type="text"
            placeholder="Search by name, email, or phone"
            className="px-4 py-2 rounded bg-gray-800 text-white w-full focus:outline-none"
          />
        </div>

        <div>
          <p className="text-xl text-textPrimary">Total members: {count}</p>
        </div>
      </div>

      {/* Filter Pop-up */}
      {isFilterOpen && (
        <div className=" flex-col fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className=" absolute bg-gray-800 text-white rounded-lg shadow-lg p-6 max-w-sm w-full ">
            <div onClick={()=>setIsFilterOpen(false)} 
            className="relative -top-3 -right-80 w-max p-1 cursor-pointer hover:bg-gray-400 rounded-full hover:text-black transition duration-300">< X/></div>
          <h3 className="text-lg font-semibold mb-2">Filter Options</h3>
          <div className="space-y-4">
            <div>
              <label className="block mb-1">Predefined Filters</label>
              <select
                value={filterOption}
                onChange={(e) => setFilterOption(e.target.value)}
                className="w-full px-2 py-1 rounded bg-gray-700 text-white"
              >
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="year">This Year</option>
                <option value="date">Specific Date</option>
                <option value="range">Date Range</option>
              </select>
            </div>

            {filterOption === "date" && (
              <div>
                <label className="block mb-1">Select Date</label>
                <DatePicker
                  selected={specificDate}
                  onChange={(date) => setSpecificDate(date)}
                  className="w-full px-2 py-1 rounded bg-gray-700 text-white"
                />
              </div>
            )}

            {filterOption === "range" && (
              <div>
                <label className="block mb-1">Select Date Range</label>
                <DatePicker
                  selectsRange
                  startDate={startDate}
                  endDate={endDate}
                  onChange={(update) => setDateRange(update)}
                  className="w-full px-2 py-1 rounded bg-gray-700 text-white"
                />
              </div>
            )}
          </div>
            <div className="flex justify-between">
          <button
            onClick={applyFilter}
            className="mt-4 w-3/6 px-4 py-2 bg-blue-600 rounded text-white hover:bg-blue-500"
          >
            Apply Filter
          </button>

          <button
            onClick={handleclearFilter} // Clear filter logic
            className={`mt-4 w-2/6 px-4 py-2 bg-gray-500 rounded text-white hover:bg-gray-400 ${clrbtn?"block":"hidden"}`}
          >
            Clear Filter
          </button>
          
          </div>
          </div>
        </div>
      )}

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredMembers.map((member) => (
          <div key={member._id} onClick={() => handleCardClick(member)}>
            <Card
              member={member}
              onDelete={() => confirmDelete(member._id)} // Open confirmation dialog
            />
          </div>
        ))}
        {filteredMembers.length === 0 && (
          <p className="text-center text-gray-500 col-span-full">
            No members found.
          </p>
        )}

      </div>

      {/* Confirmation Alert */}
      <ConfirmationAlert
        isOpen={isAlertOpen}
        onClose={() => setIsAlertOpen(false)} // Close confirmation dialog
        onConfirm={handleDelete} // Perform delete action
      />
      <ToastContainer />
    </div>
  );
};

export default Members;
