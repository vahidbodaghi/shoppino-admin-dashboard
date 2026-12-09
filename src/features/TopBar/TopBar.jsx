import { useState } from "react";
import SearchInput from "../../components/SearchInput/SearchInput";
import Profile from "../../components/Profile/Profile";

function TopBar() {
  const [search, setSearch] = useState("");
  return (
    <header className="flex items-center justify-between">
      <SearchInput
      value={search}
      onChange={e => setSearch(e.target.value)}
        placeholder="Search products, users..."
        className="w-full max-w-md"
      />
      <Profile/>
    </header>
  );
}

export default TopBar;
