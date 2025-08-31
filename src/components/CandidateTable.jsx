import React from "react";
import { ArrowLeft, ArrowRight, AudioLines, ChevronRight,ChevronDown,CircleQuestionMark } from 'lucide-react';
import { useNavigate } from "react-router-dom"

const CandidateTable = () => {
const data = [
  { phone: "+91 454 4343 343", time: "10:20 AM", date: "18/09/25", duration: "20 Mins" },
  { phone: "+91 454 4343 343", time: "10:20 AM", date: "18/09/25", duration: "20 Mins" },
  { phone: "+91 454 4343 343", time: "10:20 AM", date: "18/09/25", duration: "20 Mins" },
  { phone: "+91 454 4343 343", time: "10:20 AM", date: "18/09/25", duration: "20 Mins" },
  { phone: "+91 454 4343 343", time: "10:20 AM", date: "18/09/25", duration: "20 Mins" },
  { phone: "+91 454 4343 343", time: "10:20 AM", date: "18/09/25", duration: "20 Mins" },
  { phone: "+91 454 4343 343", time: "10:20 AM", date: "18/09/25", duration: "20 Mins" },
  { phone: "+91 454 4343 343", time: "10:20 AM", date: "18/09/25", duration: "20 Mins" }
];

const navigate = useNavigate()

  return (
    <div className="font-inter  bg-[#F9FBFC] min-h-screen">
      <div className="bg-white shadow rounded-xl ">
        <div className="flex justify-between items-center bg-[#EEF3F6] px-4 py-3">
          <div className="flex items-center">
        <AudioLines color="#4094F7" />
          <h2 className="text-lg font-medium px-2">Call History</h2>
          </div>
          <ChevronDown size={20}/>
        </div>
        <table className="min-w-full divide-y divide-gray-200 ">
<thead className="bg-[#F6F9FB] text-sm text-[#18181B]">
  <tr>
    <th className="px-6 py-3 text-left font-medium">
      Phone Number <CircleQuestionMark size={14} className="inline-block ml-1" />
    </th>
    <th className="px-6 py-3 text-left font-medium">
      Call Time & Date <CircleQuestionMark size={14} className="inline-block ml-1" />
    </th>
    <th className="px-6 py-3 text-left font-medium">
      Call Duration <CircleQuestionMark size={14} className="inline-block ml-1" />
    </th>
    <th className="px-6 py-3 text-left font-medium">
      Action <CircleQuestionMark size={14} className="inline-block ml-1" />
    </th>
  </tr>
</thead>

          <tbody className="divide-y divide-gray-100 text-[#18181B] text-sm">
  {data.map((row, i) => (
    <tr
      key={i}
      className="odd:bg-white even:bg-[#F6F9FB] hover:bg-gray-50"
    >
      <td className="px-6 py-4">{row.phone}</td>
      <td className="px-6 py-4">{`${row.time} | ${row.date}`}</td>
      <td className="px-6 py-4">{row.duration}</td>
      <td className="flex items-center px-6 py-4 text-blue-500 hover:underline cursor-pointer"
      onClick={() => navigate("/transcription")}>
        View Transcription
        <ChevronRight size={18} />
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

export default CandidateTable;
