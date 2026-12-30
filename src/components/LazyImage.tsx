import React, { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'motion/react';
import {
  DEFAULT_LAZY_IMAGE_ROOT_MARGIN,
  getLazyImageLoadState,
  resolveLazyImageSrc,
} from '../utils/timecode';
import { sanitizeMediaUrl } from '../utils/security';

interface LazyImageProps extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src'> {
  src: string;
  placeholderSrc?: string;
  rootMargin?: string;
  threshold?: number;
  eager?: boolean;
}

export function LazyImage({
  src,
  placeholderSrc,
  alt = '',
  className = '',
  rootMargin = DEFAULT_LAZY_IMAGE_ROOT_MARGIN,
  threshold = 0.01,
  eager = false,
  onLoad,
  onError,
  ...rest
}: LazyImageProps) {
  const prefersReduced = Boolean(useReducedMotion());
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [hasIntersected, setHasIntersected] = useState<boolean>(
    () => eager || typeof IntersectionObserver === 'undefined'
  );
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setIsLoaded(false);
    setHasError(false);

    if (eager || typeof IntersectionObserver === 'undefined') {
      setHasIntersected(true);
      return;
    }

    const node = imgRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.intersectionRatio > 0) {
            setHasIntersected(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [eager, rootMargin, src, threshold]);

  const safeSrc = sanitizeMediaUrl(src) ?? '';
  const safePlaceholderSrc = sanitizeMediaUrl(placeholderSrc, { allowDataImage: true }) ?? undefined;
  const activeSrc = safeSrc ? resolveLazyImageSrc(safeSrc, hasIntersected) : undefined;

  useEffect(() => {
    const node = imgRef.current;
    if (activeSrc && node && node.complete && node.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [activeSrc]);

  const loadState = getLazyImageLoadState(hasIntersected, isLoaded, hasError);

  const {
    draggable: _ignoredDraggable,
    onContextMenu,
    onDragStart,
    ...imgRest
  } = rest;

  const transitionDurationClass = prefersReduced
    ? 'duration-0'
    : placeholderSrc
      ? 'duration-500 ease-out'
      : 'duration-300';

  const imgElement = (
    <img
      ref={imgRef}
      src={activeSrc}
      alt={alt}
      decoding="async"
      draggable={false}
      data-lazy-src={src}
      data-lazy-state={loadState}
      onLoad={(event) => {
        setIsLoaded(true);
        onLoad?.(event);
      }}
      onError={(event) => {
        setHasError(true);
        onError?.(event);
      }}
      onContextMenu={(event) => {
        event.preventDefault();
        onContextMenu?.(event);
      }}
      onDragStart={(event) => {
        event.preventDefault();
        onDragStart?.(event);
      }}
      className={`${className} ${placeholderSrc ? 'relative z-[1]' : ''} pointer-events-none select-none [-webkit-touch-callout:none] [-webkit-user-drag:none] [transition-property:opacity,transform] ${transitionDurationClass} ${
        isLoaded ? 'opacity-100' : 'opacity-0'
      }`}
      {...imgRest}
    />
  );

  if (safePlaceholderSrc) {
    return (
      <>
        <img
          src={safePlaceholderSrc}
          alt=""
          aria-hidden="true"
          decoding="sync"
          draggable={false}
          data-blur-placeholder="true"
          data-placeholder-visible={isLoaded ? 'false' : 'true'}
          onContextMenu={(event) => event.preventDefault()}
          onDragStart={(event) => event.preventDefault()}
          className={`pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover blur-xl select-none [-webkit-touch-callout:none] [-webkit-user-drag:none] transition-opacity ${
            prefersReduced ? 'duration-0' : 'duration-500 ease-out'
          } ${isLoaded && !hasError ? 'opacity-0' : 'opacity-100'}`}
        />
        {imgElement}
      </>
    );
  }

  return imgElement;
}
