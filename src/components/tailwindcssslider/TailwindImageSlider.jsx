import SliderCard from "./TailwindSliderCard";
import SliderControlButton from "./TailwindSliderControlButton";
import SliderDot from "./TailwindSliderDot";
import { useImageSlider } from "../../hooks/useImageSlider";

export default function TailwindImageSlider({
  images = [],
  autoPlayDelay = 4000,
}) {
  const {
    index,
    setIndex,
    isPaused,
    setIsPaused,
    isTransitioning,
    realSlides,
    extendedSlides,
    nextSlide,
    prevSlide,
    handlers,
  } = useImageSlider(images, autoPlayDelay);

  if (!images?.length) return null;

  return (
    <div
      {...handlers}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full max-w-[1280px] mx-auto mt-12 px-3 sm:px-4 md:px-6 select-none"
    >
      <div className="relative overflow-hidden w-full rounded-2xl h-[400px] sm:h-[460px] md:h-[520px] lg:h-[560px] bg-transparent">
        <div
          className="flex h-full ease-in-out"
          style={{
            transform: `translateX(-${index * 100}%)`,
            transition: isTransitioning ? "transform 0.7s ease-in-out" : "none", // 👈 same as MUI
          }}
        >
          {extendedSlides.map((group, slideIndex) => (
            <div
              key={slideIndex}
              className="flex flex-shrink-0 w-full h-full gap-[12px] sm:gap-[20px] md:gap-[28px] px-3 sm:px-4 md:px-6 box-border"
            >
              {group.map((img, imgIndex) => (
                <SliderCard key={`${slideIndex}-${imgIndex}`} img={img} />
              ))}
            </div>
          ))}
        </div>
      </div>

      <SliderDot
        total={realSlides.length}
        currentIndex={index}
        onSelect={setIndex}
      />
      <SliderControlButton onPrev={prevSlide} onNext={nextSlide} />
    </div>
  );
}
