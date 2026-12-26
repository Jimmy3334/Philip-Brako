import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react';
import { CAROUSEL_SLIDES } from '../data/content.js';

const AUTOPLAY_MS = 4500;

const variants = {
  enter: (dir) => ({ x: dir * 72, opacity: 0, scale: 1.045 }),
  center: { x: 0, opacity: 1, scale: 1 },
  exit: (dir) => ({ x: dir * -72, opacity: 0, scale: 1.02 }),
};

/**
 * Workbench carousel: Framer Motion slide + drag/swipe, autoplay with
 * progress segments. Pauses on hover/focus and when reduced motion is set.
 */
export default function Carousel() {
  const [[index, dir], setState] = useState([0, 0]);
  const [playing, setPlaying] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [cycle, setCycle] = useState(0); // restarts the progress fill
  const reduce = useReducedMotion();
  const timer = useRef(null);

  const total = CAROUSEL_SLIDES.length;
  const slide = CAROUSEL_SLIDES[index];
  const isAuto = playing && !hovered && !reduce;

  const paginate = useCallback(
    (nextIndex, direction) => {
      setState([(nextIndex + total) % total, direction]);
      setCycle((c) => c + 1);
    },
    [total]
  );

  const next = useCallback(() => paginate(index + 1, 1), [paginate, index]);
  const prev = useCallback(() => paginate(index - 1, -1), [paginate, index]);

  /* autoplay */
  useEffect(() => {
    if (!isAuto) return;
    timer.current = setTimeout(next, AUTOPLAY_MS);
    return () => clearTimeout(timer.current);
  }, [isAuto, next, index, cycle]);

  /* preload the next slide so transitions never flash blank */
  useEffect(() => {
    const upcoming = CAROUSEL_SLIDES[(index + 1) % total];
    const img = new Image();
    img.src = upcoming.image;
  }, [index, total]);

  function onDragEnd(_, info) {
    const threshold = 70;
    if (info.offset.x < -threshold) next();
    else if (info.offset.x > threshold) prev();
    else setCycle((c) => c + 1); // restart progress after a cancelled swipe
  }

  return (
    <div
      className="carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label="Workbench photos"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <div className="carousel__frame">
        <AnimatePresence initial={false} custom={dir} mode="popLayout">
          <motion.img
            key={slide.id}
            src={slide.image}
            alt={slide.alt}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ x: { type: 'spring', stiffness: 260, damping: 32 }, opacity: { duration: 0.3 }, scale: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.12}
            onDragEnd={onDragEnd}
            style={{ objectPosition: slide.focal }}
            className="carousel__img"
            draggable={false}
          />
        </AnimatePresence>

        <span className="carousel__counter" aria-hidden="true">
          {slide.id} / 0{total}
        </span>
      </div>

      <div className="carousel__bar">
        <p className="carousel__cap">
          <b>Fig. {slide.id}</b>
          <span className="carousel__cap-title">{slide.title}: </span>
          <AnimatePresence mode="wait">
            <motion.span
              key={slide.id}
              initial={reduce ? false : { opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
            >
              {slide.caption}
            </motion.span>
          </AnimatePresence>
        </p>

        <div className="carousel__controls">
          <div className="carousel__segments" role="tablist" aria-label="Choose photo">
            {CAROUSEL_SLIDES.map((s, i) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Photo ${s.id}: ${s.title}`}
                className={`seg${i === index ? ' is-active' : ''}${i < index ? ' is-done' : ''}`}
                onClick={() => paginate(i, i > index ? 1 : -1)}
              >
                {i === index && isAuto && (
                  <motion.i
                    key={`${index}-${cycle}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTOPLAY_MS / 1000, ease: 'linear' }}
                  />
                )}
              </button>
            ))}
          </div>

          <button type="button" className="carousel__btn" onClick={prev} aria-label="Previous photo">
            <ArrowLeft size={17} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="carousel__btn"
            onClick={() => { setPlaying((p) => !p); setCycle((c) => c + 1); }}
            aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
            aria-pressed={!playing}
          >
            {playing ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
          </button>
          <button type="button" className="carousel__btn" onClick={next} aria-label="Next photo">
            <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
