import {
  motion,
  useReducedMotion,
  type HTMLMotionProps,
} from 'framer-motion';
import {
  fadeUpVariants,
  staggerParentVariants,
  STAGGER,
  VIEWPORT,
} from '../../lib/motion';

type StaggerProps = HTMLMotionProps<'div'> & {
  staggerChildren?: number;
  delayChildren?: number;
};

export function Stagger({
  children,
  staggerChildren = STAGGER.item,
  delayChildren = 0,
  ...props
}: StaggerProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      variants={staggerParentVariants(staggerChildren, delayChildren)}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, ...props }: HTMLMotionProps<'div'>) {
  const reduced = useReducedMotion();
  return (
    <motion.div variants={fadeUpVariants(reduced)} {...props}>
      {children}
    </motion.div>
  );
}

export function StaggerArticle({ children, ...props }: HTMLMotionProps<'article'>) {
  const reduced = useReducedMotion();
  return (
    <motion.article variants={fadeUpVariants(reduced)} {...props}>
      {children}
    </motion.article>
  );
}

export function StaggerLi({ children, ...props }: HTMLMotionProps<'li'>) {
  const reduced = useReducedMotion();
  return (
    <motion.li variants={fadeUpVariants(reduced)} {...props}>
      {children}
    </motion.li>
  );
}
