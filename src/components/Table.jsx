import React from "react";
import { ArrowLeft, ArrowRight, AudioLines, ChevronRight,ChevronDown,CircleQuestionMark } from 'lucide-react';
import { useNavigate } from "react-router-dom"


const CallHistoryTable = () => {
  const data = [
    { name: "Puru Koli", phone: "+91 454 4343 343", date: "18/09/25", count: "05" },
    { name: "Rohit P", phone: "+91 454 4343 343", date: "18/09/25", count: "05" },
    { name: "Yogesh K", phone: "+91 454 4343 343", date: "18/09/25", count: "05" },
    { name: "Junaid A", phone: "+91 454 4343 343", date: "18/09/25", count: "05" },
    { name: "Akshay Y", phone: "+91 454 4343 343", date: "18/09/25", count: "05" },
    { name: "Ganesh Bhau", phone: "+91 454 4343 343", date: "18/09/25", count: "05" },
    { name: "Shivani S", phone: "+91 454 4343 343", date: "18/09/25", count: "05" },
    { name: "Shivangi K", phone: "+91 454 4343 343", date: "18/09/25", count: "05" },
    { name: "Tashvik S", phone: "+91 454 4343 343", date: "18/09/25", count: "05" },
    { name: "Puru Koli", phone: "+91 454 4343 343", date: "18/09/25", count: "05" },
  ];

  const navigate = useNavigate()

  return (
    <div className="font-inter p-6 bg-[#F9FBFC] min-h-screen">
      <div className="bg-white shadow rounded-xl ">
        <div className="flex justify-between items-center bg-[#EEF3F6] px-4 py-3">
          <div className="flex items-center">
        <AudioLines color="#4094F7" />
          <h2 className="text-lg font-medium px-2">Call History</h2>
          </div>
          <ChevronDown size={20}/>
        </div>
        <table className="min-w-full divide-y divide-gray-200 ">
<thead className="bg-[#F6F9FB] text-xs text-[#18181B]">
  <tr>
    <th className="px-6 py-3 text-left font-medium">
      <div className="flex items-center gap-1">
        Name
        <CircleQuestionMark size={14} color="#98A2B3" />
      </div>
    </th>
    <th className="px-6 py-3 text-left font-medium">
      <div className="flex items-center gap-1">
        Phone Number
        <CircleQuestionMark size={14} color="#98A2B3" />
      </div>
    </th>
    <th className="px-6 py-3 text-left font-medium">
      <div className="flex items-center gap-1">
        Last Call Date
        <CircleQuestionMark size={14} color="#98A2B3" />
      </div>
    </th>
    <th className="px-6 py-3 text-left font-medium">
      <div className="flex items-center gap-1">
        Call Count
        <CircleQuestionMark size={14} color="#98A2B3" />
      </div>
    </th>
    <th className="px-6 py-3 text-left font-medium">
      <div className="flex items-center gap-1">
        Action
        <CircleQuestionMark size={14} color="#98A2B3" />
      </div>
    </th>
  </tr>
</thead>

          <tbody className="divide-y divide-gray-100 text-[#18181B] text-sm">
            {data.map((row, i) => (
              <tr
  key={i}
  className="odd:bg-white even:bg-[#F6F9FB] hover:bg-gray-50"
>

                <td className="px-6 py-4">{row.name}</td>
                <td className="px-6 py-4">{row.phone}</td>
                <td className="px-6 py-4">{row.date}</td>
                <td className="px-6 py-4">{row.count}</td>
                <td
  className="flex items-center px-6 py-4 text-blue-500 hover:underline cursor-pointer"
  onClick={() => navigate("/agent")}
>
                  View Details 
                  <ChevronRight size={18}/>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="flex justify-between items-center mt-4 px-6 py-3">
          <button className="px-3 py-2 border rounded-lg flex items-center gap-1 text-sm">
            <ArrowLeft size={18}/>
            Previous
          </button>
          <div className="flex gap-2 text-sm">
            {[1, 2, 3, "...", 8, 9, 10].map((num, i) => (
              <button
                key={i}
                className={`px-3 py-1 rounded-lg ${
                  num === 1 ? "bg-blue-50 text-blue-600" : "hover:bg-gray-100"
                }`}
              >
                {num}
              </button>
            ))}
          </div>
          <button className="px-3 py-2 border rounded-lg flex items-center gap-1 text-sm">
            Next 
            <ArrowRight size={18}/>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CallHistoryTable;
