import { useEffect } from "react";
import { useGalleria } from "@/stores/galleriaStore";
import { Card } from "@/components/Card";
import { Link } from "react-router";

function Home() {
  const slides = useGalleria((state) => state.slides);
  const loadSlides = useGalleria((state) => state.loadSlides);

  useEffect(() => {
    loadSlides();
  }, []);

  return (
    <main className="p-300 md:p-500">
      <div className="columns-1 gap-10 md:columns-2 xl:columns-4">
        {!slides.length ? (
          <p>Loading...</p>
        ) : (
          slides.map((slide) => {
            return (
              <Link
                className="block"
                key={slide.name}
                to={`/slideshow/${slide.id}`}
                aria-label={`View slide ${slide.name}`}
              >
                <Card
                  thumbnail={slide.images.thumbnail}
                  title={slide.name}
                  artist={slide.artist.name}
                />
              </Link>
            );
          })
        )}
      </div>
    </main>
  );
}

export { Home };
