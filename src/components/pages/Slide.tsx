import { Link, useParams, useNavigate } from "react-router";
import { useEffect } from "react";
import { useGalleria } from "@/stores/galleriaStore";
import viewIcon from "@/assets/shared/icon-view-image.svg";
import { Button } from "@/components/ui/button";
import { CarouselButton } from "@/components/CarouselButton";
import { ImageDisplayCard } from "@/components/ImageDisplayCard";
import { Progress } from "@/components/ui/progress";
import { CircularProgress } from "@/components/CircularProgress";

function Slide() {
  const { slideId } = useParams<{ slideId: string }>();
  const slides = useGalleria((state) => state.slides);
  const loadSlides = useGalleria((state) => state.loadSlides);
  const isFullOpen = useGalleria((state) => state.isFullOpen);
  const setIsFullOpen = useGalleria((state) => state.setIsFullOpen);
  const navigate = useNavigate();
  const timerProgress = useGalleria((state) => state.timerProgress);
  const startTimer = useGalleria((state) => state.startTimer);
  const stopTimer = useGalleria((state) => state.stopTimer);
  const isRunning = useGalleria((state) => state.isRunning);
  const setIsRunning = useGalleria((state) => state.setIsRunning);

  useEffect(() => {
    loadSlides();
  }, []);

  useEffect(() => {
    if (isRunning) {
      stopTimer();
      startTimer(5000);
    }

    if (currentIndex >= slides.length - 1) {
      stopTimer();
      setIsRunning(false);
    }
  }, [slideId, startTimer, stopTimer, isRunning]);

  useEffect(() => {
    if (timerProgress >= 100) {
      stopTimer();

      goNext();
    }
  }, [timerProgress, stopTimer]);

  const slide = slides.find((slide) => slide.id === slideId);
  const currentIndex = slides.findIndex((slide) => slide.id === slideId);

  const goNext = () => {
    if (currentIndex < slides.length - 1) {
      navigate(`/slideshow/${slides[currentIndex + 1].id}`);
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      navigate(`/slideshow/${slides[currentIndex - 1].id}`);
    }
  };

  return (
    <main className="p-300 pb-32 md:p-500 md:pb-32 xl:flex xl:items-center xl:justify-between">
      {slides.length === 0 ? (
        <p>Loading...</p>
      ) : !slide ? (
        <p>Slide not found!</p>
      ) : (
        <>
          <div className="md:relative md:flex md:items-end md:justify-between">
            <div className="relative">
              <picture>
                <source
                  media="(max-width: 375px)"
                  srcSet={slide.images.hero.small}
                />
                <img
                  className="object-cover md:h-140 md:w-118.75"
                  src={slide.images.hero.large}
                  alt={slide.name}
                />
              </picture>
              <Button
                onClick={() => setIsFullOpen(true)}
                aria-label="View full image"
                className="absolute top-4 left-4 flex cursor-pointer gap-4 rounded-none bg-black px-4 py-3.5 text-[10px] leading-[120%] font-bold tracking-[2px] uppercase md:top-auto md:bottom-4"
              >
                <img
                  className="h-3 w-3 object-contain"
                  src={viewIcon}
                  alt="View"
                />
                View image
              </Button>
            </div>
            <div className="relative -mt-14 max-w-70.5 space-y-2 bg-white p-6 md:absolute md:top-0 md:right-0 md:mt-0 md:max-w-111.25 md:p-16 md:pt-0 md:pr-0 2xl:right-auto 2xl:translate-x-96">
              <h1 className="text-2xl leading-[125%] font-bold tracking-[0px] text-black md:text-[56px] md:leading-[115%]">
                {slide.name}
              </h1>
              <p className="text-grey-400 text-[15px] leading-[135%] tracking-[0px]">
                {slide.artist.name}
              </p>
            </div>
            <img
              className="relative z-10 h-16 w-16 object-contain md:h-32 md:w-32 xl:ml-6"
              src={slide.artist.image}
            />
          </div>
          <div className="relative mt-6 md:mt-32 xl:mr-32 xl:max-w-87.5">
            <span className="text-grey-100 absolute -top-16 right-0 z-0 text-[100px] leading-[100%] font-bold tracking-[0px] md:right-auto md:text-[200px] md:leading-[115%] md:tracking-[-0.2px]">
              {slide.year}
            </span>
            <div className="flex flex-col items-start gap-16 md:mx-auto md:max-w-114.25">
              <p className="text-grey-400 relative z-10 text-sm leading-[200%] font-bold tracking-[-0.25px]">
                {slide.description}
              </p>
              <Link to={slide.source} target="_blank">
                <Button variant="outLink">Go to source</Button>
              </Link>
            </div>
          </div>
          <div className="fixed inset-x-0 bottom-0 z-40 bg-white">
            <div className="container mx-auto">
              <Progress value={((currentIndex + 1) / slides.length) * 100} />
            </div>
            <div className="container mx-auto flex items-center justify-between px-300 py-200 md:px-500 md:py-300">
              <div className="flex items-center gap-3 md:gap-6">
                {timerProgress > 0 && isRunning && (
                  <div className="h-4 w-4 md:h-6 md:w-6">
                    <CircularProgress value={timerProgress} />
                  </div>
                )}
                <div className="flex flex-col md:gap-2">
                  <h2 className="text-sm leading-[200%] font-bold tracking-[-0.25px] text-black md:text-lg md:leading-[125%] md:tracking-[0px]">
                    {slide.name}
                  </h2>
                  <p className="text-[10px] leading-[120%] tracking-[0px] text-black/75 md:text-[13px] md:leading-[125%]">
                    {slide.artist.name}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-center gap-6 md:gap-10">
                <CarouselButton
                  onClick={goPrev}
                  disabled={currentIndex <= 0}
                  direction="left"
                />
                <CarouselButton
                  onClick={goNext}
                  disabled={currentIndex >= slides.length - 1}
                  direction="right"
                />
              </div>
            </div>
          </div>
        </>
      )}
      {isFullOpen && slide && <ImageDisplayCard image={slide.images.gallery} />}
    </main>
  );
}

export { Slide };
