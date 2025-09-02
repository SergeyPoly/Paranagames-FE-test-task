'use client';

import { useEffect, useRef } from 'react';
import { SpinePlayer } from '@esotericsoftware/spine-player';

import '@esotericsoftware/spine-player/dist/spine-player.css';

const SpineHero = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current) {
      new SpinePlayer(containerRef.current, {
        jsonUrl: '/spine/hero_spine.json',
        atlasUrl: '/spine/hero_spine.atlas',
        showControls: false,
        animation: 'animation',
        alpha: true,
        backgroundColor: '#00000000',
        preserveDrawingBuffer: true,
      });
    }
  }, []);

  return (
    <div
      ref={containerRef}
      className='absolute bottom-[-41px] sm:bottom-[-58px] left-1/2 -translate-x-1/2 z-20 pointer-events-none h-[350px] w-[350px] sm:h-[500px] sm:w-[500px]'
    />
  );
};

export default SpineHero;
