import { useState } from "react";

const PreviewScreen = ({
  hexColor,
  textColor,
}: {
  hexColor: any;
  textColor: any;
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyClick = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy!", err);
    }
  };
  return (
    <div
      className="w-full aspect-square rounded-2xl shadow-inner flex items-center justify-center transition-colors duration-200"
      style={{ backgroundColor: hexColor }}
    >
      {" "}
      {/* เปลี่ยนสีตรงนี้ */}
      <div className="bg-white/20 backdrop-blur-md p-4 rounded-lg border border-white/30 text-center">
        <h2
          className="text-3xl font-mono font-bold drop-shadow-sm"
          style={{ color: textColor }}
        >
          {hexColor.toUpperCase()}
        </h2>
        <button
          className=" text-sm uppercase cursor-pointer"
          style={{ color: textColor }}
          onClick={() => handleCopyClick(hexColor)}
        >
          {copied ? "Copied!" : "Click to Copy"}
        </button>
      </div>
    </div>
  );
};

export default PreviewScreen;
