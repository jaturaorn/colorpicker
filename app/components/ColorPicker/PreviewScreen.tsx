const PreviewScreen = ({ hexColor }: { hexColor: any }) => {
  return (
    <div
      className="w-full aspect-square rounded-2xl shadow-inner flex items-center justify-center transition-colors duration-200"
      style={{ backgroundColor: hexColor }}
    >
      {" "}
      {/* เปลี่ยนสีตรงนี้ */}
      <div className="bg-white/20 backdrop-blur-md p-4 rounded-lg border border-white/30 text-center">
        <h2 className="text-3xl font-mono font-bold text-white drop-shadow-sm">
          {hexColor}
        </h2>
        <p className="text-white/80 text-sm uppercase">Click to Copy</p>
      </div>
    </div>
  );
};

export default PreviewScreen;
