import viteLogo from '/vite.svg';
import './App.css';
import Loader from './loader';
import { useRef, useState } from 'react';
import * as LDRS from 'ldrs';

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
    name: 'bouncy',
    fullScreen: false,
    size: '65',
    color: '#2563eb',
    stroke: '4',
    strokeLength: '1',
    loaderBgOpacity: '0.1',
    bgColor: 'bg-gradient-to-b from-cyan-200/50 to-blue-300/50',
    blurBg: true,
    speed: '4'
  });

  console.log(loaderStyle);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-gradient-to-br from-slate-100 to-slate-300">
      {/* Left Panel - Controls */}
      <aside className="w-full md:w-1/3 lg:w-1/4 bg-white shadow-lg p-6 space-y-6 max-h-screen overflow-y-scroll">
        <h1 className="text-2xl font-bold text-slate-800">Loader Playground</h1>

        {/* Loader Type */}
        <div>
          <label className="block mb-1 text-sm font-semibold text-slate-700">Select a loader</label>
          <select
            onChange={(e) =>
              setLoaderStyle((prev) => ({
                ...prev,
                name: e.target.value as keyof typeof LDRS
              }))
            }
            className=" text-black w-full rounded-2xl border border-slate-300 p-2 focus:ring-2 focus:ring-blue-500">
            {loaderOptions.map((x) => (
              <option key={x} value={x}>
                {x}
              </option>
            ))}
          </select>
        </div>
        <div className="flex justify-around items-center">
          {/* Fullscreen toggle */}
          <div className="relative z-[100]">
            <p className="text-sm font-semibold text-slate-700">Fullscreen Loader</p>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                className="sr-only peer "
                type="checkbox"
                checked={loaderStyle.fullScreen}
                onChange={() =>
                  setLoaderStyle((prev) => ({
                    ...prev,
                    fullScreen: !prev.fullScreen
                  }))
                }
              />
              <div className="peer rounded-full outline-none duration-100 after:duration-500 w-14 h-8 bg-blue-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500  after:content-['No'] after:absolute after:outline-none after:rounded-full after:h-6 after:w-6 after:bg-white after:text-xs after:top-1 after:left-1 after:flex after:justify-center after:items-center  after:text-sky-800 after:font-bold peer-checked:after:translate-x-6 peer-checked:after:content-['Yes'] peer-checked:after:border-white peer-checked:bg-blue-500"></div>
            </label>
          </div>
          {/* Blur Background */}
          <div>
            <p className="text-sm font-semibold text-slate-700">Blur Background</p>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                className="sr-only peer"
                type="checkbox"
                checked={loaderStyle.blurBg}
                onChange={() =>
                  setLoaderStyle((prev) => ({
                    ...prev,
                    blurBg: !prev.blurBg
                  }))
                }
              />
              <div className="peer rounded-full outline-none duration-100 after:duration-500 w-14 h-8 bg-blue-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500  after:content-['No'] after:absolute after:outline-none after:rounded-full after:h-6 after:w-6 after:bg-white after:text-xs after:top-1 after:left-1 after:flex after:justify-center after:items-center  after:text-sky-800 after:font-bold peer-checked:after:translate-x-6 peer-checked:after:content-['Yes'] peer-checked:after:border-white peer-checked:bg-blue-500"></div>
            </label>
          </div>
        </div>
        {/* Size */}
        <div>
          <label className="block mb-1 text-sm font-semibold text-slate-700">Size</label>
          <input
            type="number"
            min="10"
            max="200"
            value={loaderStyle.size}
            onChange={(e) => setLoaderStyle((prev) => ({ ...prev, size: e.target.value }))}
            className="text-black w-full rounded-2xl border border-slate-300 p-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>
        {/* Color */}
        <div>
          <label className="block mb-1 text-sm font-semibold text-slate-700">Color</label>
          <input
            type="color"
            value={loaderStyle.color}
            onChange={(e) => setLoaderStyle((prev) => ({ ...prev, color: e.target.value }))}
            className="w-full h-10 rounded-2xl cursor-pointer"
          />
        </div>
          {/* bg color */}
         {/*
        <div>
          <label className="block mb-1 text-sm font-semibold text-slate-700">Background Color (tailwind class)</label>
          <input
            type="text"
            value={loaderStyle.bgColor}
            onChange={(e) => setLoaderStyle((prev) => ({ ...prev, bgColor: e.target.value }))}
            className=" text-black px-2 w-full h-10 rounded-2xl cursor-pointer"
          />
        </div> */}

        {/* speed */}
        <div>
          <label className="block mb-1 text-sm font-semibold text-slate-700">Speed</label>
          <input
            type="number"
            min="0.1"
            max="7.0"
            step={0.1}
            value={loaderStyle.speed}
            onChange={(e) => setLoaderStyle((prev) => ({ ...prev, speed: e.target.value }))}
            className="text-black w-full rounded-2xl border border-slate-300 p-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>
        {/* stroke */}
        <div>
          <label className="block mb-1 text-sm font-semibold text-slate-700">Stroke</label>
          <input
            type="number"
            step={0.1}
            value={loaderStyle.stroke}
            onChange={(e) => setLoaderStyle((prev) => ({ ...prev, stroke: e.target.value }))}
            className="text-black w-full rounded-2xl border border-slate-300 p-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>
         {/* strokeLength */}
        <div>
          <label className="block mb-1 text-sm font-semibold text-slate-700">Stroke length</label>
          <input
            type="number"
            min={0.1}
            max={1.0}
            step={0.1}
            value={loaderStyle.strokeLength}
            onChange={(e) => setLoaderStyle((prev) => ({ ...prev, strokeLength: e.target.value }))}
            className="text-black w-full rounded-2xl border border-slate-300 p-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>
         {/* loaderBgOpacity */}
        <div>
          <label className="block mb-1 text-sm font-semibold text-slate-700">Loader background opacity</label>
          <input
            type="number"
            min="0"
            max="1.0"
            step={0.1}
            value={loaderStyle.loaderBgOpacity}
            onChange={(e) => setLoaderStyle((prev) => ({ ...prev, loaderBgOpacity: e.target.value }))}
            className="text-black w-full rounded-2xl border border-slate-300 p-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </aside>

      {/* Right Panel - Preview */}
      <main className="flex-1 flex items-center justify-center p-6">
        <div
          className={`flex flex-col items-center justify-center gap-4 ${
            loaderStyle.fullScreen
              ? 'fixed inset-0 bg-white/70 backdrop-blur-lg z-50'
              : 'relative w-[320px] h-[240px] bg-white shadow-lg rounded-lg'
          }`}
          ref={ref}>
          <a href="https://vite.dev" target="_blank" rel="noreferrer">
            <img src={viteLogo} className="h-12 animate-pulse" alt="Vite logo" />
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
