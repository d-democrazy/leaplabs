// src/hooks/useMarqueeTicker.js
import { useRef, useEffect, useCallback } from "react";

export function useMarqueeTicker({
  itemCount,
  speed = 1.5,
  pauseOnHover = true,
}) {
  const trackRef = useRef(null);
  const state = useRef({
    offset: 0,
    isDragging: false,
    startX: 0,
    dragStartOffset: 0,
    isHovered: false,
    hasDragged: false,
  });

  useEffect(() => {
    if (itemCount === 0) return;
    let animationFrameId;

    const animate = () => {
      const track = trackRef.current;
      if (track && track.children.length > itemCount) {
        const firstItem = track.children[0];
        const secondSetFirstItem = track.children[itemCount];
        const singleSetWidth =
          secondSetFirstItem.offsetLeft - firstItem.offsetLeft;

        if (
          !state.current.isDragging &&
          !(pauseOnHover && state.current.isHovered)
        ) {
          state.current.offset -= speed;
        }

        if (singleSetWidth > 0) {
          while (state.current.offset <= -singleSetWidth) {
            state.current.offset += singleSetWidth;
          }
          while (state.current.offset > 0) {
            state.current.offset -= singleSetWidth;
          }
        }

        track.style.transform = `translate3d(${state.current.offset}px, 0, 0)`;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animationFrameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrameId);
  }, [speed, pauseOnHover, itemCount]);

  const tickerProps = {
    onMouseEnter: useCallback(() => {
      state.current.isHovered = true;
    }, []),
    onMouseLeave: useCallback(() => {
      state.current.isHovered = false;
    }, []),
    onPointerDown: useCallback((e) => {
      state.current.isDragging = true;
      state.current.hasDragged = false;
      state.current.startX = e.clientX;
      state.current.dragStartOffset = state.current.offset;
      e.currentTarget.setPointerCapture(e.pointerId);
    }, []),
    onPointerMove: useCallback((e) => {
      if (!state.current.isDragging) return;
      const deltaX = e.clientX - state.current.startX;
      if (Math.abs(deltaX) > 4) state.current.hasDragged = true;
      state.current.offset = state.current.dragStartOffset + deltaX;
    }, []),
    onPointerUp: useCallback((e) => {
      state.current.isDragging = false;
      e.currentTarget.releasePointerCapture(e.pointerId);
    }, []),
    onClickCapture: useCallback((e) => {
      if (state.current.hasDragged) {
        e.preventDefault();
        e.stopPropagation();
      }
    }, []),
  };

  return { trackRef, tickerProps };
}
