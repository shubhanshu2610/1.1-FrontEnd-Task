import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-gradient-to-r from-[#c1d5d8] to-[#c5d8e8] shadow-sm">
      <div className="flex justify-between items-center px-4 py-2">
        {/* Logo Section */}
        <div className="flex items-center gap-2">
          <img src="/logo.png" alt="Logo" className="h-6" />
        </div>

        {/* Right Side Controls */}
        <div className="flex items-center gap-3">
          {/* User Info */}
          <div className="flex items-center rounded-full pl-1 pr-4 py-1 bg-white/20 border border-white/25">
            <span className="w-10 h-10 flex items-center justify-center rounded-full bg-green-500 text-white text-md">
              PK
            </span>
            <div>
              <div className="ml-2 text-xs text-gray-700">Puru Koli</div>
              <div className="ml-2 text-md font-semibold text-black">03:27</div>
            </div>
          </div>

          {/* Call Controls */}
          <div className="bg-white/20 flex items-center p-2 rounded-full border border-white/25">
            <div className="flex items-center gap-2">
              {[
                { src: "/receive.png", alt: "Call" },
                { src: "/reject.png", alt: "End" },
                { src: "/pause.png", alt: "Pause" },
                { src: "/play.png", alt: "Play" },
                { src: "/contact.png", alt: "User" },
              ].map((btn, idx) => (
                <button
                  key={idx}
                  className="w-9 h-9 rounded-full flex items-center justify-center bg-white border border-gray-200 hover:bg-gray-50"
                >
                  <img src={btn.src} alt={btn.alt} className="w-3 h-3" />
                </button>
              ))}
            </div>

            {/* Divider */}
            <div className="w-px h-8 bg-white mx-2"></div>

            {/* Extra Buttons */}
            <div className="flex gap-2">
              {[
                { src: "/merge.png", alt: "Merge" },
                { src: "/delete.png", alt: "Delete" },
              ].map((btn, idx) => (
                <button
                  key={idx}
                  className="w-9 h-9 rounded-full flex items-center justify-center bg-white border border-gray-200 hover:bg-gray-50"
                >
                  <img src={btn.src} alt={btn.alt} className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
