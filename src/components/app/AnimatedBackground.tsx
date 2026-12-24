export function AnimatedBackground() {
  return (
    <svg width="100vw" height="100vh" id="background-svg" className="fixed opacity-4 -z-10 inset-0">
      <defs>
        <pattern className="dark:fill-white fill-black" id="pattern" x="0" y="0" width="600" height="100" patternUnits="userSpaceOnUse">
          <text fontSize="100" x="0" y="80" id="background-text">FormBuilder</text>
          <text x="50" y="100" id="background-text">Create</text>
          <text x="200" y="100" id="background-text">Interact</text>
          <text x="350" y="100" id="background-text">Customize</text>
        </pattern>
      </defs>
      <rect id="background-rect" x="0" y="0" width="100%" height="100%" fill="url(#pattern)" />
    </svg>
  )
}