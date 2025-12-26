import React, {
  FC,
  PropsWithChildren,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import classnames from 'classnames';
import { Dimensions, ResizerProp, Sizes } from './types';
import styles from './resize.module.scss';

const calculateNewSize = (
  currentSize: number,
  delta: number,
  minSize: number,
  maxSize: number,
) => {
  const newSize = currentSize + delta;
  return Math.min(Math.max(newSize, minSize), maxSize);
};

export const Resizer: FC<PropsWithChildren<ResizerProp>> = ({
  className,
  children,
  resize,
  theme = 'light',
  maxHeight = Infinity,
  maxWidth = Infinity,
  position = 'center',
}) => {
  const containerRef = useRef<Nullable<HTMLDivElement>>(null);
  const refResizer = useRef<Nullable<HTMLDivElement>>(null);
  const initialDimensions = useRef<Nullable<Dimensions>>(null);
  const [sizes, setSizes] = useState<Nullable<Sizes>>(null);

  const [minimumSizes, setMinimumSizes] = useState({
    width: 0,
    height: 0,
  });

  const handleMouseUp = useCallback(() => {
    initialDimensions.current = null;
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    e.preventDefault();
    if (!initialDimensions.current) return;

    const {
      coordinate: [initialX, initialY],
      sizes: { width, height },
    } = initialDimensions.current;

    const dx = resize !== 'vertical' ? initialX - e.clientX : 0;
    const dy = resize !== 'horizontal' ? initialY - e.clientY : 0;

    const newWidth = calculateNewSize(width, dx, minimumSizes.width, maxWidth);
    const newHeight = calculateNewSize(
      height,
      dy,
      minimumSizes.height,
      maxHeight,
    );

    setSizes({
      width: newWidth,
      height: newHeight,
    });
  }, [maxHeight, maxWidth, minimumSizes.height, minimumSizes.width, resize]);

  const handleMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (containerRef.current) {
      const { width, height } = containerRef.current.getBoundingClientRect();
      initialDimensions.current = {
        coordinate: [event.clientX, event.clientY],
        sizes: { width, height },
      };
    }
  };

  useEffect(() => {
    if (!containerRef.current) return;
    const { width, height } = containerRef.current.getBoundingClientRect();
    setMinimumSizes({ width, height });
  }, []);

  useEffect(() => {
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, [handleMouseMove, handleMouseUp]);

  return (
    <div
      ref={containerRef}
      className={classnames(className, styles['resizer-wrapper'])}
      style={{
        ...(sizes ? sizes : {}),
      }}
    >
      <div
        ref={refResizer}
        className={classnames(
          styles.resizer,
          styles[`icon-${position}`],
          styles[`icon-${theme}-theme`],
        )}
        onMouseDown={handleMouseDown}
      ></div>
      {children}
    </div>
  );
};
