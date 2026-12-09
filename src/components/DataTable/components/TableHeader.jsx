
export default function TableHeader({ header }) {
  const { Buttons } = header;

  return (
    <div className="flex h-16 items-center justify-between px-4">
      <p className="text-xl">
        <strong>{header.title}</strong>
      </p>

      <div className="flex items-center gap-2">
        {typeof Buttons === "function" ? <Buttons /> : Buttons}
      </div>
    </div>
  );
}
