export default function BgGlow() {
  return (
    <>
      <div
        className="fixed -top-48 -left-48 w-[700px] h-[700px] rounded-full pointer-events-none z-0 animate-drift"
        style={{
          background: "radial-gradient(circle, rgba(0,217,111,0.07) 0%, transparent 70%)",
        }}
      />
      <div
        className="fixed -bottom-36 -right-36 w-[500px] h-[500px] rounded-full pointer-events-none z-0"
        style={{
          background: "radial-gradient(circle, rgba(0,217,111,0.05) 0%, transparent 70%)",
          animation: "drift 15s ease-in-out infinite alternate-reverse",
        }}
      />
    </>
  );
}
