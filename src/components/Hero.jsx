import { assets } from "../assets/assets.js";
function Hero() {
  return (
    <div className="flex flex-col sm:flex-row items-center bg-[#fdfaf5] min-h-[500px] sm:min-h-[550px]">
      {/* Hero left side */}
      <div className="w-full sm:w-1/2 flex flex-col items-start justify-center  gap-4 sm:gap-6">
        <h1 className="text-3xl sm:text-4xl font-semibold text-[#1a5d1a] leading-tight">
          Sustainable Tableware <br className="hidden sm:block" /> for a Greener Tomorrow
        </h1>
        <div className="w-24 sm:w-full h-1 bg-[#dda15e] rounded-full max-w-[100px] sm:max-w-md my-2 sm:my-0"></div>
        <p className="font-medium text-base sm:text-lg text-[#5c4033] leading-relaxed max-w-lg">
          100% Natural & Biodegradable <br className="hidden sm:block" /> Plates, Bowls, & Cutlery Made from Rice Straw
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-4 w-full sm:w-auto">
          <a href="/collection">
            <button className="bg-[#dda15e] text-white px-3 py-2 rounded shadow-sm text-base hover:bg-[#bc8a4f] transition-all flex items-center justify-center gap-2 w-full sm:w-auto">
              Shop Now <span className="text-xl pt-1">›</span>
            </button>
          </a>

          <button className="bg-[#1a5d1a] border border-[#1a5d1a] text-white px-3 py-2 rounded shadow-sm text-md text-base hover:bg-[#144714] transition-all w-full sm:w-auto">
            Book Your Sample Kit <span className="text-xl pt-1">›</span>
          </button>
        </div>
      </div>
      {/* Hero right side */}
      <div className="w-full sm:w-1/2 flex justify-center sm:justify-end items-center h-full">
        <img className="w-full h-auto object-cover max-h-[400px] sm:max-h-[600px]" src={assets.hero_img} alt="Sustainable Tableware" />
      </div>
    </div>
  );
}

export default Hero;
