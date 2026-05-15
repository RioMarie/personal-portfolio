import { useEffect, useState } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

interface GalleryModalProps {
  images: string[];
  title: string;
  startIndex?: number;
  onClose: () => void;
}

export default function GalleryModal({ images, title, startIndex = 0, onClose }: GalleryModalProps) {
  const [current, setCurrent] = useState(startIndex);

  const prev = () => setCurrent((c) => (c - 1 + images.length) % images.length);
  const next = () => setCurrent((c) => (c + 1) % images.length);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-2xl overflow-hidden max-w-3xl w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-3 border-b border-blush/30">
          <p className="font-display text-charcoal text-lg">{title}</p>
          <div className="flex items-center gap-3">
            <span className="text-xs text-muted">{current + 1} / {images.length}</span>
            <button
              onClick={onClose}
              className="text-muted hover:text-charcoal transition-colors"
              aria-label="Close gallery"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Image */}
        <div className="relative bg-cream flex items-center justify-center" style={{ minHeight: 360 }}>
          <img
            key={current}
            src={images[current]}
            alt={`${title} screenshot ${current + 1}`}
            className="max-h-[60vh] w-full object-contain"
          />

          {images.length > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute left-3 bg-white/90 hover:bg-white text-charcoal rounded-full p-1.5 shadow transition-all"
                aria-label="Previous"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={next}
                className="absolute right-3 bg-white/90 hover:bg-white text-charcoal rounded-full p-1.5 shadow transition-all"
                aria-label="Next"
              >
                <ChevronRight size={20} />
              </button>
            </>
          )}
        </div>

        {/* Thumbnail strip */}
        {images.length > 1 && (
          <div className="flex gap-2 px-5 py-3 overflow-x-auto border-t border-blush/30">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`flex-shrink-0 rounded-lg overflow-hidden border-2 transition-all ${
                  i === current ? "border-coral" : "border-transparent opacity-60 hover:opacity-90"
                }`}
              >
                <img src={img} alt="" className="h-12 w-16 object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
