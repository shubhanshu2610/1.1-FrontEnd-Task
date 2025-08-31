import { Link, useLocation } from "react-router-dom";

const menuItems = [
  { img: "/dashboard.png", path: "/" },
  { img: "/gift.png", path: "/gifts" },
  { img: "/dashboard2.png", path: "/dashboard" },
  { img: "/tags.png", path: "/edit" },
  { img: "/filter.png", path: "/team" },
  { img: "/analytics.png", path: "/analytics" },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <div className="min-h-screen w-20 bg-[#F9FBFC] flex flex-col justify-between py-6 px-3 border-r border-gray-200">
      {/* Top menu images */}
      <div className="flex flex-col gap-3 items-center">
        {menuItems.map((item, index) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={index}
              to={item.path}
              className={`w-9 h-9 flex items-center justify-center rounded-md transition-all ${
                isActive
                  ? "bg-gradient-to-br from-[#A2C5F2] to-[#AFCFFF]"
                  : "bg-[#D4E0E7]"
              }`}
            >
              <img
                src={item.img}
                alt={`icon-${index}`}
                className="w-5 h-5 object-contain"
              />
            </Link>
          );
        })}
      </div>

      {/* Bottom images (now same style as top) */}
      <div className="flex flex-col gap-3 items-center">
        {[
          { img: "/profile.png", path: "/profile" },
          { img: "/settings.png", path: "/settings" },
        ].map((item, index) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={index}
              to={item.path}
              className={`w-9 h-9 flex items-center justify-center rounded-md transition-all ${
                isActive
                  ? "bg-gradient-to-br from-[#A2C5F2] to-[#AFCFFF]"
                  : "bg-[#D4E0E7]"
              }`}
            >
              <img
                src={item.img}
                alt={item.path}
                className="w-5 h-5 object-contain"
              />
            </Link>
          );
        })}
      </div>
    </div>
  );
}
