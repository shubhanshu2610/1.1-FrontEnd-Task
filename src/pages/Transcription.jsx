import React from 'react';
import CallAnalysis from '../components/CallAnalysis';
import { ChevronRight, ChevronDown,AudioLines } from 'lucide-react';
import Player from '../components/Records';

function Transcription() {
  return (
    <div className="w-full font-inter bg-gray-50 min-h-screen p-6">
      {/* Breadcrumb */}
      <div className="text-sm text-gray-500 flex items-center gap-2 mb-4">
        <span>Home</span>
        <span className="text-gray-400"><ChevronRight size={16}/></span>
        <span>Candidates Details</span>
        <span className="text-gray-400"><ChevronRight size={16}/></span>
        <span className="font-normal text-[#252C32]">Call Transcription 1</span>
      </div>

      {/* Candidate Header */}
      <div className="bg-white  shadow-sm border border-[#E7E8E9] rounded-md">
        <div className="flex justify-between items-center bg-[#EEF3F6] px-4 py-3 ">
          <div className="flex items-center">
        <AudioLines color="#4094F7" />
          <h2 className="text-lg font-medium px-2">Call Transcript</h2>
          </div>
          <ChevronDown size={20}/>
        </div>
        <Player/>
      </div>

      {/* Call History Table */}
      <CallAnalysis/>

    <div className="bg-white shadow-sm border border-[#E7E8E9] mt-4 rounded-md">
  <div className="flex justify-between items-center bg-[#EEF3F6] px-4 py-3 rounded-t-md">
    <div className="flex items-center">
      <AudioLines color="#4094F7" />
      <h2 className="text-lg font-medium px-2">Add Notes</h2>
    </div>
    <ChevronDown size={20} />
  </div>

  <div className="p-5">
    <p className="text-[#191D23] opacity-80">
      Dominantly neutral emotion throughout the call. One utterance reached angry (ID 8).<br />
      A few sad or withdrawn detections, especially towards the end.
    </p>

    <div className="flex justify-end mt-4">
      <button className="bg-[#548FF7] hover:bg-[#3b6fd1] text-white px-7 py-2 rounded-2xl font-medium">
        Save
      </button>
    </div>
  </div>
</div>

    </div>
    
  );
}

export default Transcription;
