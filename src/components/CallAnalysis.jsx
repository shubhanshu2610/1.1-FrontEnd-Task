import React from "react";
import { AudioLines, ChevronDown } from "lucide-react";

const CallAnalysis = () => {
  const sections = [
    {
      title: "💼Professionalism",
      points: [
        "Dominantly neutral emotion throughout the call.",
        "One utterance reached angry (ID 8).",
        "A few sad or withdrawn detections, especially towards the end.",
      ],
      score: { top: 4, bottom: 5 },
    },
    {
      title: "🎙️Vocal Tone",
      points: [
        "Dominantly neutral emotion throughout the call.",
        "One utterance reached angry (ID 8).",
        "A few sad or withdrawn detections, especially towards the end.",
      ],
      score: { top: 4, bottom: 5 },
    },
    {
      title: "📞Call Handling Quality",
      points: [
        "Dominantly neutral emotion throughout the call.",
        "One utterance reached angry (ID 8).",
        "A few sad or withdrawn detections, especially towards the end.",
      ],
      score: { top: 4, bottom: 4 },
    },
    {
      title: "😀Speaking Tone",
      points: [
        "Dominantly neutral emotion throughout the call.",
        "One utterance reached angry (ID 8).",
        "A few sad or withdrawn detections, especially towards the end.",
      ],
      score: { top: 3, bottom: 5 },
    },
    {
      title: "🗣️Speaking Style",
      points: [
        "Speaking Rate: Mostly slow, with occasional fast bursts.",
        "Engagement: Predominantly neutral, some withdrawn responses from the customer.",
        "Hesitation: Minimal, suggesting confident speech.",
      ],
      score: { top: 2, bottom: 5 },
    },
    {
      title: "🤝Customer Engagement",
      points: [
        "Speaking Rate: Mostly slow, with occasional fast bursts.",
        "Engagement: Predominantly neutral, some withdrawn responses from the customer.",
        "Hesitation: Minimal, suggesting confident speech.",
      ],
      score: { top: 4, bottom: 5 },
    },
  ];

  return (
    <div className="font-inter bg-[#F9FBFC] min-h-screen mt-4">
      <div className="bg-white shadow rounded-xl pb-2">
        <div className="flex justify-between items-center bg-[#EEF3F6] px-4 py-3">
          <div className="flex items-center">
            <AudioLines color="#4094F7" />
            <h2 className="text-lg font-medium px-2">Call Analysis</h2>
          </div>
          <ChevronDown size={20} />
        </div>

        {sections.map((section, index) => (
          <div
            key={index}
            className="m-4 border border-[#DDE5ED] p-3 rounded-lg flex items-center justify-between"
          >
            <div>
              <h1 className="text-[#191D23] font-medium text-xl">
                {section.title}
              </h1>
              <ul className="list-disc pl-5 text-[#191D23] opacity-80">
                {section.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col">
              <div
                className={`px-8 py-3 font-medium text-lg text-white rounded-t-lg ${
                  section.score.top < 3 ? "bg-[#FF7752]" : "bg-[#22BEA4]"
                }`}
              >
                {section.score.top}
              </div>
              <div
                className={`px-8 py-3 font-medium text-lg rounded-b-lg ${
                  section.score.bottom < 3
                    ? "bg-[#FF7752] text-white"
                    : "bg-[#F6F6F6] text-[#7A7CA6]"
                }`}
              >
                {section.score.bottom}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CallAnalysis;
