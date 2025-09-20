import React from 'react';
import axios from 'axios';

const Setting = () => {
  const handleDownloadExcel = async () => {
    try {
      const response = await axios.get('http://localhost:4000/generate/excel', {
         withCredentials:true, responseType: 'blob' // Ensures the response is treated as a Blob (binary file)
      });
      console.log(response);
      // Extract the filename from the response headers (if available)
      const contentDisposition = response.headers['content-disposition'];
      const filename = contentDisposition
        ? contentDisposition.split('filename=')[1]?.split(';')[0]?.replace(/"/g, '') // Extract filename
        : 'download.xlsx'; // Default filename

      // Create a downloadable URL for the file
      const url = window.URL.createObjectURL(new Blob([response.data], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' }));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', filename); // Set the filename
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      // console.error('Failed to download the Excel file:', error);
      alert('An error occurred while downloading the file. Please try again later.');
    }
  };

  return (
    <div className='flex flex-col items-center justify-center'>
    <h1 className="text-2xl font-bold mb-4 text-white">Download Member Data</h1>
    <button
      onClick={handleDownloadExcel}
      className="bg-green-600 text-white px-4 py-2 w-2/6 rounded hover:bg-green-700 transition duration-300"
    >
      Download
    </button>
    </div>
  );
};

export default Setting;


// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// const Settings = () => {
//   const [members, setMembers] = useState([]);
//   const [selectedMembers, setSelectedMembers] = useState([]);
//   const [message, setMessage] = useState('');
//   const [isSending, setIsSending] = useState(false);

//   useEffect(() => {
//     // Fetch members from the API
//     const fetchMembers = async () => {
//       try {
//         const response = await axios.get("http://localhost:4000/members/get-members", {
//           withCredentials: true,
//         }); // Update with your API endpoint
//         setMembers(response.data.members);
//       } catch (error) {
//         console.error('Error fetching members:', error);
//       }
//     };

//     fetchMembers();
//   }, []);

//   const handleSelectMember = (id) => {
//     setSelectedMembers((prev) =>
//       prev.includes(id) ? prev.filter((memberId) => memberId !== id) : [...prev, id]
//     );
//   };

//   const handleSendMessage = async () => {
//     if (!message) {
//       alert('Please enter a message before sending.');
//       return;
//     }

//     setIsSending(true);

//     try {
//       // const response = await axios.post('/api/send-message', {
//       //   message,
//       //   memberIds: selectedMembers,
//       // });
//       console.log('Message:', message);
//       console.log('Selected Members:', selectedMembers);

//       alert('Message sent successfully!');
//       // console.log('Message response:', response);
//     } catch (error) {
//       console.error('Error sending message:', error);
//       alert('Failed to send the message.');
//     } finally {
//       setIsSending(false);
//     }
//   };

//   return (
//     <div className="p-6 bg-bgPrimary text-textPrimary">
//       <h1 className="text-2xl font-bold mb-4">Settings</h1>

//       <div className="mb-6 p-4 bg-bgCard rounded-lg shadow-md">
//         <h2 className="text-xl font-semibold mb-2">Send Custom Message</h2>
//         <textarea
//           className="w-full p-3 mb-4 border border-borderLight bg-inputBg text-inputText rounded-md focus:outline-none focus:ring-2 focus:ring-inputFocus"
//           rows="4"
//           placeholder="Type your message here..."
//           value={message}
//           onChange={(e) => setMessage(e.target.value)}
//         ></textarea>

//         <button
//           onClick={handleSendMessage}
//           disabled={isSending || selectedMembers.length === 0}
//           className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${
//             isSending || selectedMembers.length === 0
//               ? 'bg-gray-400 cursor-not-allowed text-gray-700'
//               : 'bg-buttonPrimary hover:bg-buttonPrimaryHover text-white'
//           }`}
//         >
//           {isSending ? 'Sending...' : 'Send Message'}
//         </button>
//       </div>

//       <div className="p-4 bg-bgCard rounded-lg shadow-md">
//         <h2 className="text-xl font-semibold mb-4">Select Members</h2>
//         <table className="w-full border-collapse">
//           <thead>
//             <tr className="bg-bgSecondary">
//               <th className="border border-borderLight p-3 text-left">Select</th>
//               <th className="border border-borderLight p-3 text-left">Name</th>
//               <th className="border border-borderLight p-3 text-left">Email</th>
//               <th className="border border-borderLight p-3 text-left">Phone</th>
//             </tr>
//           </thead>
//           <tbody>
//             {members.map((member, index) => (
//               <tr
//                 key={member._id}
//                 className={`${
//                   index % 2 === 0 ? 'bg-bgSecondary' : 'bg-bgTertiary'
//                 } hover:bg-bgPrimary transition-colors`}
//               >
//                 <td className="border border-borderLight p-3 text-center">
//                   <input
//                     type="checkbox"
//                     checked={selectedMembers.includes(member._id)}
//                     onChange={() => handleSelectMember(member._id)}
//                     className="h-4 w-4 text-buttonPrimary focus:ring-inputFocus rounded"
//                   />
//                 </td>
//                 <td className="border border-borderLight p-3">{member.name}</td>
//                 <td className="border border-borderLight p-3">{member.email}</td>
//                 <td className="border border-borderLight p-3">{member.phone}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default Settings;
