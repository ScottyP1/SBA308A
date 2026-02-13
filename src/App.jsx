import { Outlet } from "react-router-dom"
import ColorBends from "./components/ColorBends"

function App() {

  return (
    <main className="relative h-screen w-full">
      <div className="absolute inset-0 z-0">
        <ColorBends
          colors={["#0059ff", "#9971ff", "#444444"]}
          rotation={0}
          speed={0.2}
          scale={.8}
          frequency={1}
          warpStrength={1}
          mouseInfluence={1}
          parallax={0.1}
          noise={.01}
          transparent
          autoRotate={0}
          color=""
        />
      </div>
      <div className="relative z-10">
        <Outlet />
      </div>
      <span className="text-white">All content provided by OMDB API</span>
    </main>
  )
}

export default App
