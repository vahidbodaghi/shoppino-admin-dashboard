export default function TableRow({ children }) {
  return (
    <div
      className="
        flex flex-1 items-center text-sm
        *:h-14 *:flex *:items-center *:px-3
        *:flex-1
        odd:bg-white
        even:bg-[#eeeaf8]
        hover:bg-[#e4dcff]
        transition-colors duration-200
      "
    >
      {children}
    </div>
  );
}
