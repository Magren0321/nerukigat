'use client';

import clsx from 'clsx';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import React from 'react';
import { navigationItems } from './navigation';

export const NavigationBar = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLElement>) => {
  const pathname = usePathname();
  const activeIndex = navigationItems.findIndex(
    ({ href }) =>
      pathname === href || (href !== '/' && pathname.startsWith(`${href}/`))
  );
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const radius = useMotionValue(0);
  const handleMouseMove = React.useCallback(
    ({ clientX, clientY, currentTarget }: React.MouseEvent) => {
      const bounds = currentTarget.getBoundingClientRect();
      mouseX.set(clientX - bounds.left);
      mouseY.set(clientY - bounds.top);
      radius.set(Math.sqrt(bounds.width ** 2 + bounds.height ** 2) / 2.5);
    },
    [mouseX, mouseY, radius]
  );

  const capsuleGlow = useMotionTemplate`radial-gradient(${radius}px circle at ${mouseX}px ${mouseY}px, var(--spotlight-color) 0%, transparent 65%)`;
  const toolbarGlow = useMotionTemplate`radial-gradient(ellipse 3.5rem 1.25rem at calc(${mouseX}px + 3.5rem) center, var(--spotlight-color), transparent)`;

  return (
    <nav
      onMouseMove={handleMouseMove}
      className={clsx(
        'group relative mx-auto w-fit',
        '[--spotlight-color:rgb(96_165_250_/_0.2)] dark:[--spotlight-color:rgb(96_165_250_/_0.09)]',
        className
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="site-header-control-surface filter-bg pointer-events-none absolute inset-0 rounded-full"
      >
        <motion.div
          className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-500 group-hover:opacity-100 motion-reduce:transition-none"
          style={{ background: capsuleGlow }}
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-14 -inset-y-0.5 motion-reduce:hidden"
        style={{ opacity: 'var(--header-background-opacity, 0)' }}
      >
        <motion.div
          className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: toolbarGlow }}
        />
      </div>

      <ul className="relative mx-3 grid auto-cols-fr grid-flow-col text-center text-sm font-medium text-zinc-800 dark:text-zinc-200">
        {navigationItems.map(({ href, text }, index) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={index === activeIndex ? 'page' : undefined}
              className={clsx(
                'block whitespace-nowrap rounded-lg px-3 py-2 transition-colors duration-200 motion-reduce:transition-none motion-reduce:hover:bg-blue-500/10 dark:motion-reduce:hover:bg-blue-400/10',
                index === activeIndex
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'hover:text-blue-700 dark:hover:text-blue-300'
              )}
            >
              {text}
            </Link>
          </li>
        ))}
      </ul>
      {activeIndex >= 0 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 bottom-1"
        >
          <div
            className="flex justify-center transition-transform duration-200 ease-out motion-reduce:transition-none"
            style={{
              width: `${100 / navigationItems.length}%`,
              transform: `translateX(${activeIndex * 100}%)`,
            }}
          >
            <span className="h-0.5 w-4 rounded-full bg-blue-600 dark:bg-blue-400" />
          </div>
        </div>
      )}
    </nav>
  );
};
