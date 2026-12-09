import CategoryTable from "../../components/common/Categories/CategoryTable";
import SectionTitle from "../../components/common/SectionTitle";

export default function Categories() {
  return (
    <div className="space-y-6">
      <SectionTitle title="Categories" />

      <CategoryTable />
    </div>
  );
}