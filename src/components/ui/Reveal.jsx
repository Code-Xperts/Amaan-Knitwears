import { m } from 'framer-motion';
import { ease } from './motion.js';

/** Fades content up once when it enters the viewport. MotionConfig reducedMotion="user" disables the movement. */
export function Reveal({ as = 'div', delay = 0, y = 18, className, children, ...rest }) {
  const Cmp = m[as];
  return (
    <Cmp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.6, ease, delay }}
      {...rest}
    >
      {children}
    </Cmp>
  );
}
