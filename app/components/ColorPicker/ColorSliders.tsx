"use client";

import { ChangeEvent, useState } from "react";

interface RGB {
  r: number;
  g: number;
  b: number;
}

const ColorSliders = ({ rgb, setRgb }: { rgb: any; setRgb: any }) => {
  const handleSliderChange = (key: keyof RGB, value: string) => {
    const textToNumber = Number(value);
    setRgb((prev) => ({ ...prev, [key]: textToNumber }));
  };

  return (
    <div className="space-y-8 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-800">Adjust Color</h3>
      <div className="space-y-6">
        {channels.map(({ key, label, colorClass }) => (
          <div key={key} className="group">
            <div className="flex justify-between text-sm font-medium text-slate-600">
              <span className="text-sm font-bold text-slate-500 uppercase tracking-wider">
                {label}
              </span>
              <span className="px-3 py-1 bg-slate-100 rounded-md text-sm font-mono font-bold text-slate-700 group-hover:bg-slate-200 transition-colors">
                {rgb[key]}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="255"
              value={rgb[key]}
              onChange={(e) => handleSliderChange(key, e.target.value)}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-500"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default ColorSliders;

const channels = [
  { key: "r", label: "Red", colorClass: "accent-red-500" },
  { key: "g", label: "Green", colorClass: "accent-green-500" },
  { key: "b", label: "Blue", colorClass: "accent-blue-500" },
] as const;
