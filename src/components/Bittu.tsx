/** Bittu, the friendly robot who explains things. */
export default function Bittu({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const s = { sm: "h-9 w-9 text-xl", md: "h-11 w-11 text-2xl", lg: "h-16 w-16 text-4xl" }[size];
  return (
    <span className={`grid shrink-0 place-items-center rounded-2xl border-2 border-accent/40 bg-accent-soft ${s}`} aria-hidden>
      🤖
    </span>
  );
}
