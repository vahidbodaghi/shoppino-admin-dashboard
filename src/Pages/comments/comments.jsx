import CommentsOverview from "../../features/Comments/CommentsOverview";
import CommentsTable from "../../features/Comments/CommentsTable";


export default function Comments() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Comments
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Manage and moderate customer comments.
        </p>
      </div>

      <CommentsOverview />

      <CommentsTable />
    </div>
  );
}