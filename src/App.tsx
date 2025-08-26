import viteLogo from "/vite.svg";
import "./App.css";
import Loader from "./loader";
import { useRef, useState } from "react";
import * as LDRS from "ldrs";

type loaderT = {
  name: keyof typeof LDRS;
  size: string;
  color: string;
  speed: string;
  stroke: string;
  strokeLength: string;
  loaderBgOpacity: string;
  bgColor: string;
  blurBg: boolean;
  fullScreen: boolean;
};

function App() {
  const ref = useRef<HTMLDivElement>(null);
  const loaderOptions = Object.keys(LDRS).map((x) => x);

  const [loaderStyle, setLoaderStyle] = useState<loaderT>({
    name: "bouncy",
    fullScreen: false,
    size: "40",
    color: "#2563eb",
    stroke: "4",
    strokeLength: "100",
    loaderBgOpacity: "0.5",
    bgColor: "#ffffff",
    blurBg: true,
    speed: "40",
  });

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gradient-to-br from-slate-100 to-slate-300">
      {/* Left Panel - Controls */}
      <aside className="w-full md:w-1/3 lg:w-1/4 bg-white shadow-lg p-6 space-y-6">
        <h1 className="text-2xl font-bold text-slate-800">Loader Playground</h1>

        {/* Loader Type */}
        <div>
          <label className="block mb-1 text-sm font-semibold text-slate-700">
            Select a loader
          </label>
          <select
            onChange={(e) =>
              setLoaderStyle((prev) => ({
                ...prev,
                name: e.target.value as keyof typeof LDRS,
              }))
            }
            className="w-full rounded-md border border-slate-300 p-2 focus:ring-2 focus:ring-blue-500"
          >
            {loaderOptions.map((x) => (
              <option key={x} value={x}>
                {x}
              </option>
            ))}
          </select>
        </div>

        {/* Fullscreen toggle */}
        <div className="relative z-[100]">
          <p className="text-sm font-semibold text-slate-700">
            Fullscreen Loader
          </p>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              className="sr-only peer"
              type="checkbox"
              checked={loaderStyle.fullScreen}
              onChange={() =>
                setLoaderStyle((prev) => ({
                  ...prev,
                  fullScreen: !prev.fullScreen,
                }))
              }
            />
            <div className="w-14 h-7 bg-slate-300 rounded-full peer peer-checked:bg-blue-500 transition-all">
              <div className="w-6 h-6 bg-white rounded-full shadow-md transform transition-all peer-checked:translate-x-7"></div>
            </div>
          </label>
        </div>

        {/* Blur Background */}
        <div>
          <p className="text-sm font-semibold text-slate-700">
            Blur Background
          </p>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              className="sr-only peer"
              type="checkbox"
              checked={loaderStyle.blurBg}
              onChange={() =>
                setLoaderStyle((prev) => ({
                  ...prev,
                  blurBg: !prev.blurBg,
                }))
              }
            />
            <div className="w-14 h-7 bg-slate-300 rounded-full peer peer-checked:bg-blue-500 transition-all">
              <div className="w-6 h-6 bg-white rounded-full shadow-md transform transition-all peer-checked:translate-x-7"></div>
            </div>
          </label>
        </div>

        {/* Size */}
        <div>
          <label className="block mb-1 text-sm font-semibold text-slate-700">
            Size
          </label>
          <input
            type="number"
            min="10"
            max="200"
            value={loaderStyle.size}
            onChange={(e) =>
              setLoaderStyle((prev) => ({ ...prev, size: e.target.value }))
            }
            className="w-full rounded-md border border-slate-300 p-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Color */}
        <div>
          <label className="block mb-1 text-sm font-semibold text-slate-700">
            Color
          </label>
          <input
            type="color"
            value={loaderStyle.color}
            onChange={(e) =>
              setLoaderStyle((prev) => ({ ...prev, color: e.target.value }))
            }
            className="w-16 h-10 border border-slate-300 rounded-md cursor-pointer"
          />
        </div>
      </aside>

      {/* Right Panel - Preview */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div
          className={`flex flex-col items-center justify-center gap-4 ${
            loaderStyle.fullScreen
              ? "fixed inset-0 bg-white/70 backdrop-blur-lg z-50"
              : "relative w-[320px] h-[240px] bg-white shadow-lg rounded-lg"
          }`}
          ref={ref}
        >
          <a href="https://vite.dev" target="_blank" rel="noreferrer">
            <img
              src={viteLogo}
              className="h-12 animate-pulse"
              alt="Vite logo"
            />
          </a>
          <Loader
            name={loaderStyle.name}
            size={loaderStyle.size}
            color={loaderStyle.color}
            blurBg={loaderStyle.blurBg}
            speed={loaderStyle.speed}
            stroke={loaderStyle.stroke}
            loaderBgOpacity={loaderStyle.loaderBgOpacity}
            strokeLength={loaderStyle.strokeLength}
            bgColor="bg-gradient-to-b from-cyan-200/50 to-blue-300/50"
            containerRef={ref}
          />
        </div>
      </main>
    </div>
  );
}

export default App;
