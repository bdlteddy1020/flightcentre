const FallbackNotice = ({ children }) => (
  <div className="border border-amber-300 bg-amber-50 rounded-md p-2">
    <p className="text-[10px] uppercase tracking-wide text-amber-700 font-semibold mb-1">
      Best guess
    </p>
    {children}
  </div>
);

export default FallbackNotice;
