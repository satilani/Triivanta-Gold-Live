import React, { useEffect, useRef } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export interface LightboxRenderItem {
  src: string;
  title: string;
  subtitle: string;
  alt: string;
  width: number;
  height: number;
}

interface RenderLightboxProps {
  items: LightboxRenderItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export const RenderLightbox: React.FC<RenderLightboxProps> = ({
  items,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const isOpen = activeIndex !== null && items[activeIndex] !== undefined;
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    return () => {
      previousFocusRef.current?.focus?.();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % items.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + items.length) % items.length);
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onChangeIndex]);

  if (!isOpen || activeIndex === null) return null;

  const current = items[activeIndex];
  const handlePrev = () => onChangeIndex((activeIndex - 1 + items.length) % items.length);
  const handleNext = () => onChangeIndex((activeIndex + 1) % items.length);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#140B08]/95 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-4 max-w-7xl w-full mx-auto">
        <div className="min-w-0">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#F2D99B] block">
            {`Artistic Architectural Render · ${String(activeIndex + 1).padStart(2, '0')} / ${String(
              items.length
            ).padStart(2, '0')}`}
          </span>
          <h3 className="font-editorial text-[21px] sm:text-[25px] text-[#FAF5EA] font-medium truncate">
            {current.title}
          </h3>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          className="min-w-[44px] min-h-[44px] flex items-center justify-center text-white/90 hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 rounded-sm transition-colors cursor-pointer shrink-0"
          aria-label="Close full-screen view"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div
        className="relative flex-1 flex items-center justify-center my-4 min-h-0 max-w-7xl w-full mx-auto"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {items.length > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous render"
            className="absolute left-0 sm:left-3 z-10 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#FAF5EA] bg-[#140B08]/80 hover:bg-[#190F0B] border border-[#C59F50]/50 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <img
          src={current.src}
          width={current.width}
          height={current.height}
          decoding="async"
          alt={current.alt}
          className="max-h-[74vh] max-w-full w-auto h-auto object-contain rounded-sm border border-white/15 shadow-2xl"
          referrerPolicy="no-referrer"
        />

        {items.length > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next render"
            className="absolute right-0 sm:right-3 z-10 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#FAF5EA] bg-[#140B08]/80 hover:bg-[#190F0B] border border-[#C59F50]/50 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Bottom Caption */}
      <div className="max-w-7xl w-full mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-white/90 border-t border-white/15 pt-3">
        <span>{current.subtitle}</span>
        {items.length > 1 && (
          <div className="flex items-center gap-2">
            {items.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => onChangeIndex(idx)}
                className={`min-w-[44px] min-h-[44px] flex items-center justify-center px-2.5 text-[11px] font-mono rounded-sm border transition-colors cursor-pointer ${
                  idx === activeIndex
                    ? 'bg-[#E6C67E] text-[#190F0B] border-[#E6C67E] font-semibold'
                    : 'bg-transparent text-[#EFE7D8] border-[#C59F50]/40 hover:border-[#E6C67E]'
                }`}
              >
                {String(idx + 1).padStart(2, '0')}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
