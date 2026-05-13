import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import './CustomCursor.css';

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;

    const onMouseMove = (e) => {
      // Immediate movement for the main dot
      gsap.to(cursor, {
        x: e.clientX,
        y: e.clientY,
        duration: 0,
      });

      // Smooth delayed follow for the outer ring
      gsap.to(follower, {
        x: e.clientX,
        y: e.clientY,
        duration: 0.6,
        ease: 'power3.out',
      });
    };

    const onMouseDown = () => {
      gsap.to(cursor, { scale: 0.8, duration: 0.2 });
      gsap.to(follower, { scale: 1.5, opacity: 0.2, duration: 0.2 });
    };

    const onMouseUp = () => {
      gsap.to(cursor, { scale: 1, duration: 0.2 });
      gsap.to(follower, { scale: 1, opacity: 0.5, duration: 0.2 });
    };

    const addHoverEvents = () => {
      const interactables = document.querySelectorAll('a, button, input, textarea, [data-cursor="hover"]');
      interactables.forEach((el) => {
        el.addEventListener('mouseenter', () => {
          gsap.to(follower, { scale: 1.8, backgroundColor: 'rgba(138, 43, 226, 0.2)', border: 'none', duration: 0.3 });
          gsap.to(cursor, { opacity: 0, duration: 0.3 });
        });
        el.addEventListener('mouseleave', () => {
          gsap.to(follower, { scale: 1, backgroundColor: 'transparent', border: '1px solid var(--accent-color)', duration: 0.3 });
          gsap.to(cursor, { opacity: 1, duration: 0.3 });
        });
      });
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);

    // Initial event bindings
    setTimeout(addHoverEvents, 500); // Wait for render

    // Re-bind when DOM changes (e.g. moving between pages)
    const observer = new MutationObserver(() => {
      addHoverEvents();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="custom-cursor"></div>
      <div ref={followerRef} className="custom-cursor-follower"></div>
    </>
  );
};

export default CustomCursor;
