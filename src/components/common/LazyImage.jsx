import { useState, useEffect } from 'react';

export const LazyImage = ({ src, alt, className, fallback = '/placeholder.jpg' }) => {
  const [imageSrc, setImageSrc] = useState(fallback);
  const [imageRef, setImageRef] = useState();

  useEffect(() => {
    let observer;
    if (imageRef && imageSrc === fallback) {
      observer = new IntersectionObserver(
        entries => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              setImageSrc(src);
              observer.unobserve(imageRef);
            }
          });
        },
        { rootMargin: '50px' }
      );
      observer.observe(imageRef);
    }
    return () => {
      if (observer && imageRef) {
        observer.unobserve(imageRef);
      }
    };
  }, [imageRef, imageSrc, src, fallback]);

  return (
    <img
      ref={setImageRef}
      src={imageSrc}
      alt={alt}
      className={className}
      loading="lazy"
    />
  );
};
