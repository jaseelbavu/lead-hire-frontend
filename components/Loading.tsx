export default function Loading() {
  return (
    <div className="fixed inset-0 flex items-center justify-center">
      <div className="relative">
        {/* Main spinner ring */}
        <div className="w-12 h-12 border-2 border-gray-200 rounded-full"></div>
        <div className="absolute inset-0 w-12 h-12 border-2 border-transparent border-t-gray-900 rounded-full animate-spin"></div>
        
        {/* Subtle loading text */}
        <p className="absolute top-20 left-1/2 transform -translate-x-1/2 text-gray-400 text-xs font-medium tracking-wider uppercase whitespace-nowrap">
          Loading
        </p>
      </div>
    </div>
  );
}