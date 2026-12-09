
import { FaShieldAlt } from "react-icons/fa";
import { IoChevronDown } from "react-icons/io5";

export default function Profile({
  name = "Vahid",
  role = "Super Admin",
  avatar,
}) {
  return (
    <div className="flex items-center gap-3 rounded-xl px-3 py-2 transition-all hover:bg-[#6425ff]/5 cursor-pointer">

      {/* Avatar */}
      <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full bg-[#A6f7e2]">
        {avatar ? (
          <img
            src={avatar}
            alt={name}
            className="h-full w-full object-cover"
          />
        ) : (
          <span className="text-lg font-bold text-[#6425ff]">
            {name.charAt(0).toUpperCase()}
          </span>
        )}
      </div>

      {/* User Info */}
      <div className="flex flex-col">
        <span className="text-sm font-semibold text-gray-800">
          {name}
        </span>

        <span className="flex items-center gap-1 text-xs font-medium text-[#6425ff]">
          <FaShieldAlt />
          {role}
        </span>
      </div>

      <IoChevronDown className="text-gray-400" />
    </div>
  );
}
