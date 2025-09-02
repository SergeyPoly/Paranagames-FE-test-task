'use client';

import { FC, ReactNode, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { LuX } from 'react-icons/lu';
import clsx from 'clsx';
import Timer from '@/components/Timer/Timer';
import WelcomeOfferGroup from '@/components/WelcomeOfferGroup/WelcomeOfferGroup';
import BadgeIcon from '@/assets/badge-shimmer.svg';

import css from './PromoButton.module.css';

interface IOffset {
  x: number;
  y: number;
}

interface PromButtonProps {
  initialSeconds: number;
  children: ReactNode;
}

const PromButton: FC<PromButtonProps> = ({ initialSeconds, children }) => {
  const [showPopup, setShowPopup] = useState(false);
  const [offset, setOffset] = useState<IOffset>({ x: 0, y: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (showPopup) {
      const handleEscapeKey = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          handleClosePopup();
        }
      };

      const handleOutsideClick = (e: MouseEvent) => {
        if (overlayRef.current && e.target === overlayRef.current) {
          handleClosePopup();
        }
      };

      window.addEventListener('keydown', handleEscapeKey);
      window.addEventListener('mousedown', handleOutsideClick);

      return () => {
        window.removeEventListener('keydown', handleEscapeKey);
        window.removeEventListener('mousedown', handleOutsideClick);
      };
    }
  }, [showPopup]);

  const handleButtonClick = () => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const viewportCenterX = window.innerWidth / 2;
      const viewportCenterY = window.innerHeight / 2;

      const offsetX = centerX - viewportCenterX;
      const offsetY = centerY - viewportCenterY;

      setOffset({ x: offsetX, y: offsetY });
    }

    setShowPopup(true);
  };

  const handleClosePopup = () => {
    setShowPopup(false);
  };

  return (
    <>
      <button
        ref={buttonRef}
        onClick={handleButtonClick}
        className={clsx(
          css.button_transition,
          'focus-visible:outline-hidden focus-visible:ring-0 disabled:pointer-events-none',
        )}>
        {children}
        <Timer initialSeconds={initialSeconds} />
      </button>

      {showPopup && (
        <div
          ref={overlayRef}
          className='fixed inset-0 flex items-center justify-center p-4 z-50 bg-gray-900 bg-opacity-80 transition-opacity duration-300'>
          <motion.div
            initial={{ opacity: 0, scale: 0.3, x: offset.x, y: offset.y }}
            animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
            transition={{ duration: 0.3 }}>
            <div className='w-[469px] relative'>
              <WelcomeOfferGroup />
              <div
                ref={popupRef}
                className={clsx(css.popup, 'rounded-2xl relative w-[343px] h-[581px] mx-auto')}>
                <button
                  onClick={handleClosePopup}
                  className='focus-visible:outline-hidden focus-visible:ring-0 disabled:pointer-events-none inline-flex items-center justify-center font-medium transition-colors disabled:opacity-50 border border-close-btn rounded-full text-sm absolute z-30 p-0 size-6 [backdrop-filter:blur(6px)] max-[340px]:right-1/8 top-4 right-3 hover:bg-close-btn'>
                  <LuX className='text-white' />
                </button>
                <div className='absolute top-[275px] left-[-20px]'>
                  <div
                    className={clsx(
                      css.badge_text_container,
                      'absolute top-1/2 left-1/2 text-center',
                    )}>
                    <p
                      className={clsx(
                        css.badge_text,
                        'text-badge-text font-bold text-[34px]/[27px] tracking-tighter',
                      )}>
                      200%
                    </p>
                    <p
                      className={clsx(
                        css.badge_text,
                        'text-badge-text font-bold text-[12px] tracking-tighter',
                      )}>
                      MORE VALUE
                    </p>
                  </div>
                  <BadgeIcon />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </>
  );
};

export default PromButton;
