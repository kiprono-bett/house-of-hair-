import Link from 'next/link';

export default function PromoBar() {
  return (
    <div className="sticky top-0 z-50 relative bg-gradient-to-r from-gold-400 via-gold-300 to-gold-400 text-emerald-900 py-0.5 px-4 shadow-lg overflow-hidden">
      {/* Shimmer effect using CSS animation */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0" style={{
        animation: 'shimmer 2s infinite'
      }}></div>
      
      <div className="max-w-7xl mx-auto flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2">
          <span className="text-lg animate-bounce">✨</span>
          <p className="font-bold text-xs md:text-sm" style={{
            animation: 'fadeInOut 4s ease-in-out infinite'
          }}>
            Limited Time: First-time clients get <span className="text-emerald-900 font-black">15% OFF</span> all services!
          </p>
        </div>
        <Link 
          href="/contact" 
          className="bg-emerald-900 text-gold-400 px-3 md:px-5 py-1 rounded-full font-bold hover:bg-emerald-800 transition-all duration-300 text-xs md:text-sm whitespace-nowrap ml-4 hover:scale-105"
        >
          Book Now
        </Link>
      </div>

      <style>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateX(100%);
            opacity: 0;
          }
        }

        @keyframes fadeInOut {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.3;
          }
        }
      `}</style>
    </div>
  );
}
