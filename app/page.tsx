"use client";

import ColorSliders from "./components/ColorPicker/ColorSliders";
import { useState } from "react";
import PreviewScreen from "./components/ColorPicker/PreviewScreen";

export default function Home() {
  const [rgb, setRgb] = useState({ r: 59, g: 130, b: 246 });

  const rgbToHex = (r: number, g: number, b: number): string => {
    const covertColorR = r.toString(16).padStart(2, "0");
    const covertColorG = g.toString(16).padStart(2, "0");
    const covertColorB = b.toString(16).padStart(2, "0");

    return `#${covertColorR}${covertColorG}${covertColorB}`;
  };

  const getContrastColor = (r: number, g: number, b: number) => {
    const yiq = r * 0.299 + g * 0.587 + 0.114 * b;

    return yiq >= 128 ? "#000000" : "#FFFFFF";
  };

  const hexColor = rgbToHex(rgb.r, rgb.g, rgb.b);

  const textColor = getContrastColor(rgb.r, rgb.g, rgb.b);
  return (
    <div className="min-h-screen bg-slate-50 p-8 flex flex-col items-center">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row">
        {/* Left Side: Preview */}
        <div className="w-full md:w-1/2 p-8 bg-slate-100 flex flex-col items-center justify-center space-y-6">
          {/* [PreviewScreen Component goes here] */}
          <PreviewScreen hexColor={hexColor} textColor={textColor} />
        </div>

        {/* Right Side: Controls */}
        <div className="w-full md:w-1/2 p-8 space-y-8">
          {/* [ColorSliders & ToolBox goes here] */}
          <ColorSliders rgb={rgb} setRgb={setRgb} />
        </div>
      </div>
      {/* [PaletteHistory goes here] */}
    </div>
  );
}
