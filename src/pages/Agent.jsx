import React from 'react';
import CandidateTable from '../components/CandidateTable';
import { ChevronRight } from 'lucide-react';

function Agent() {
  return (
    <div className="w-full font-inter bg-gray-50 min-h-screen p-6">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 flex items-center gap-2 mb-4">
        <span>Home</span>
        <span className="text-gray-400"><ChevronRight size={16}/></span>
        <span className="font-normal text-[#252C32]">Candidates Details</span>
      </div>

      {/* Candidate Header */}
      <div className="bg-[#EDF4FB] shadow-sm rounded-xl p-6 mb-6 flex justify-between items-center">
        <div>
          <p className="font-medium text-[#101828] opacity-80">Candidate Name</p>
          <h2 className="text-2xl font-semibold text-[#18181B]">Puru Koli</h2>
        </div>
        <div className="flex items-center gap-10">
          <div className="text-center">
            <p className="text-sm text-[#101828] opacity-80">Final Score</p>
            <p className="text-2xl font-semibold text-[#18181B]">124/200</p>
          </div>
          <div className="text-center">
            <p className="text-sm text-[#101828] opacity-80">Final Result</p>
            <p className="text-2xl font-semibold text-[#22BEA4]">Selected</p>
          </div>
        </div>
      </div>

      {/* Call History Table */}
      <CandidateTable />
    </div>
  );
}

export default Agent;
