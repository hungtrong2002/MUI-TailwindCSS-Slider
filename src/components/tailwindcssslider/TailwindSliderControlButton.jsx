export default function SliderControlsButton({ onPrev, onNext }) {
  return (
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-screen h-full flex justify-between items-center pointer-events-none">
      <button
        onClick={onPrev}
        aria-label="Previous"
        className="pointer-events-auto bg-yellow-400 hover:bg-yellow-500 text-black font-bold 
                   w-11 sm:w-12 h-20 sm:h-24 md:h-28 flex items-center justify-center 
                   rounded-2xl shadow-md ml-2 sm:ml-4 transition-transform hover:scale-105"
      >
        ❮
      </button>

      <button
        onClick={onNext}
        aria-label="Next"
        className="pointer-events-auto bg-yellow-400 hover:bg-yellow-500 text-black font-bold 
                   w-11 sm:w-12 h-20 sm:h-24 md:h-28 flex items-center justify-center 
                   rounded-2xl shadow-md mr-2 sm:mr-4 transition-transform hover:scale-105"
      >
        ❯
      </button>
    </div>
  );
}
