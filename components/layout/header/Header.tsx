'use client';

import { Navigation } from '@/components/layout/header/TabNavigation';
import { Dialog } from '@/components/ui/dialog/Dialog';
import {
  AnimatePresence,
  easeInOut,
  motion,
  type MotionStyle,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { PageContainer } from '../container/PageContainer';
import { NavigationBar } from './NavigationBar';

export const Header = () => {
  const { scrollY } = useScroll();
  const backgroundOpacity = useTransform(scrollY, [12, 96], [0, 1], {
    ease: easeInOut,
  });
  const backgroundStyle: MotionStyle & {
    '--header-background-opacity': MotionValue<number>;
  } = { '--header-background-opacity': backgroundOpacity };
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div className="sticky top-0 z-[999]" style={backgroundStyle}>
      <div className="relative h-[var(--site-header-height)] w-full py-2">
        <div
          aria-hidden="true"
          className="site-header-surface pointer-events-none absolute inset-0 border-b border-zinc-900/5 bg-zinc-50/90 backdrop-blur-md dark:border-zinc-100/10 dark:bg-zinc-900/90"
        />

        <PageContainer className="relative flex items-center justify-center">
          <Link href="/" className="z-0 mr-auto lg:z-[5]">
            <Image
              src={'/avatar.png'}
              width={40}
              height={40}
              alt="avatar"
              priority
              className="rounded-full"
            />
          </Link>
          <div className="ml-[-40px] hidden flex-1 lg:block">
            <NavigationBar />
          </div>
        </PageContainer>
      </div>
      <div className="fixed right-4 top-2 z-50 lg:hidden">
        <Dialog>
          <AnimatePresence mode="wait">
            <motion.div
              initial={shouldReduceMotion ? false : { y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={shouldReduceMotion ? undefined : { y: -50, opacity: 0 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
            >
              <Navigation />
            </motion.div>
          </AnimatePresence>
        </Dialog>
      </div>
    </motion.div>
  );
};
