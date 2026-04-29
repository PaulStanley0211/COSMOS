import { motion, useReducedMotion, type HTMLMotionProps } from 'framer-motion';
import { imageEntranceVariants, VIEWPORT } from '../../lib/motion';

type MotionImageProps = HTMLMotionProps<'img'>;

export function MotionImage(props: MotionImageProps) {
  const reduced = useReducedMotion();
  return (
    <motion.img
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={imageEntranceVariants(reduced)}
      decoding={props.decoding ?? 'async'}
      loading={props.loading ?? 'lazy'}
      {...props}
    />
  );
}
