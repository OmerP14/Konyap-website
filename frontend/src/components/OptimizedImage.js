import { useState, useEffect, useRef } from 'react';

const OptimizedImage = ({ src, alt, className, ...props }) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const imgRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: '50px' }
    );

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={imgRef} className={className} style={{ position: 'relative', overflow: 'hidden' }}>
      {!isLoaded && (
        <div 
          className="absolute inset-0 bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] animate-pulse"
          style={{ willChange: 'opacity' }}
        />
      )}
      {isInView && (
        <img
          src={src}
          alt={alt}
          onLoad={() => setIsLoaded(true)}
          className={`${className} transition-opacity duration-500 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}
          loading="lazy"
          decoding="async"
          style={{ willChange: 'opacity' }}
          {...props}
        />
      )}
    </div>
  );
};

export default OptimizedImage;
