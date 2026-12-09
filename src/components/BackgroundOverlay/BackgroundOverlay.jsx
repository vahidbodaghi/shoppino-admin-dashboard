export default function BackgroundOverlay() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-30 overflow-hidden bg-[#f8f7ff]">
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage: `
            linear-gradient(#6425ff 1px, transparent 1px),
            linear-gradient(90deg, #6425ff 1px, transparent 1px)
          `,
          backgroundSize: "35px 35px",
        }}
      />

      <div
        className="
        absolute -top-32 -right-25 h-87.5 w-87.5
        rounded-full border-55
        border-[#9ec6fa]/20
      "
      />

      <div
        className="
        absolute -bottom-40 -left-32 h-100 w-100 rounded-full border-60 border-[#A6f7e2]/25"
      />
      <div className="absolute top-1/2 right-[15%] h-24 w-24 rotate-45 rounded-3xl bg-[#ffe5a5]/20" />
    </div>
  );
}
