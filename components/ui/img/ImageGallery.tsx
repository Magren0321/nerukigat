'use client';

import type { ReactNode } from 'react';
import { useCallback, useEffect, useId, useRef, useState } from 'react';
import styles from './ImageGallery.module.css';

const buttonClassName =
  'pointer-events-auto grid size-11 place-items-center rounded-lg bg-transparent text-textColor opacity-80 hover:opacity-100 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current aria-disabled:pointer-events-none aria-disabled:opacity-0 aria-disabled:focus-visible:opacity-100 motion-safe:transition-opacity';

export const ImageGallery = ({
  children,
  label = '横滑相册',
}: {
  children: ReactNode;
  label?: string;
}) => {
  const viewportId = useId();
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [{ canScrollBack, canScrollForward }, setScrollEdges] = useState({
    canScrollBack: false,
    canScrollForward: false,
  });

  const updateScroll = useCallback(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const { scrollLeft, scrollWidth, clientWidth } = viewport;
    const canScrollBack = scrollLeft > 1;
    const canScrollForward = scrollWidth - clientWidth - scrollLeft > 1;

    setScrollEdges((current) =>
      current.canScrollBack === canScrollBack &&
      current.canScrollForward === canScrollForward
        ? current
        : { canScrollBack, canScrollForward }
    );
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const observer = new ResizeObserver(updateScroll);
    observer.observe(viewport);
    observer.observe(track);
    return () => observer.disconnect();
  }, [updateScroll]);

  const scrollToPhoto = (direction: 'previous' | 'next') => {
    if (direction === 'previous' ? !canScrollBack : !canScrollForward) return;

    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const trackStart = track.getBoundingClientRect().left;
    const starts = Array.from(
      track.querySelectorAll(':scope > :not(p), :scope > p > :not(br)'),
      (photo) => photo.getBoundingClientRect().left - trackStart
    );
    const current = viewport.scrollLeft;
    const target =
      direction === 'next'
        ? starts.find((start) => start > current + 1) ??
          viewport.scrollWidth - viewport.clientWidth
        : starts.reverse().find((start) => start < current - 1) ?? 0;
    viewport.scrollTo({ left: target });
  };

  return (
    <div className={`not-prose my-8 min-w-0 ${styles.gallery}`}>
      <div
        id={viewportId}
        ref={viewportRef}
        role="region"
        aria-label={label}
        tabIndex={0}
        onClickCapture={(event) => {
          if (event.detail > 0 && event.target instanceof HTMLImageElement) {
            event.currentTarget.blur();
          }
        }}
        onScroll={updateScroll}
        className={`overflow-x-auto overscroll-x-contain focus-visible:outline-offset-2 motion-safe:scroll-smooth ${styles.viewport}`}
      >
        <div ref={trackRef} className={`flex w-max items-start gap-4 ${styles.track}`}>
          {children}
        </div>
      </div>
      {(canScrollBack || canScrollForward) && (
        <>
          <div
            className={`${styles.edge} ${styles.leadingEdge}`}
            data-scrollable={canScrollBack}
          >
            <button
              type="button"
              className={buttonClassName}
              aria-label="上一张"
              aria-controls={viewportId}
              aria-disabled={!canScrollBack}
              tabIndex={canScrollBack ? 0 : -1}
              onClick={() => scrollToPhoto('previous')}
            >
              <span aria-hidden="true" className="icon-[tabler--chevron-left] size-6" />
            </button>
          </div>
          <div
            className={`${styles.edge} ${styles.trailingEdge}`}
            data-scrollable={canScrollForward}
          >
            <button
              type="button"
              className={buttonClassName}
              aria-label="下一张"
              aria-controls={viewportId}
              aria-disabled={!canScrollForward}
              tabIndex={canScrollForward ? 0 : -1}
              onClick={() => scrollToPhoto('next')}
            >
              <span aria-hidden="true" className="icon-[tabler--chevron-right] size-6" />
            </button>
          </div>
        </>
      )}
    </div>
  );
};
