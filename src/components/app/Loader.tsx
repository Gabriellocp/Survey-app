
export function Loader() {
  const dots = Array.from({ length: 5 }).map((_, idx) => idx);
  return (<div className="flex flex-col items-center gap-1 select-none">
    <div className="relative flex items-center gap-2">
      {dots.map((dot, idx) => {
        return <div className="bg-white rounded-full size-2 animate-bounce" style={{
          animationDelay: `${dot * 50}ms`,
          // top: Math.sin(dot) * 3,
          // left: dot
        }}>
        </div>
      })}
    </div>
    <div className="tracking-widest text-xs">
      loading
    </div>
  </div>)
}