import { BiSearch } from "react-icons/bi";



export default function SearchInput({
  value,
  onChange,
  placeholder = "Search anything...",
}) {
  return (
    <div className="relative w-1/3">
      <BiSearch
        size={20}
        className="absolute left-3 top-2/5 -translate-y-1/2 text-[#6425ff]"
      />

      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="
          w-full
          rounded-xl
          border border-gray-100
          bg-white
          py-3 pl-11 pr-4
          text-sm text-gray-700
          outline-none
          transition-all duration-200
          placeholder:text-gray-400
          focus:border-[#6425ff]
          focus:ring-4 focus:ring-[#6425ff]/10
        "
      />
    </div>
  );
}
