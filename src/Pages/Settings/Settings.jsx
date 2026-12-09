import { Outlet } from "react-router";
import SectionTitle from "../../components/common/SectionTitle";

export default function Settings() {
  return (
    <div className="space-y-6">
      <SectionTitle title="Settings" />

      <Outlet />
    </div>
  );
}