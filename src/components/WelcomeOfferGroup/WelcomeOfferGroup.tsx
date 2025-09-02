'use client';

import Image from 'next/image';
import welcomeImg from '@/assets/welcome.png';
import coin1 from '@/assets/coin-1.png';
import coin2 from '@/assets/coin-2.png';
import coin3 from '@/assets/coin-3.png';
import coin4 from '@/assets/coin-4.png';

import css from './WelcomeOfferGroup.module.css';
import clsx from 'clsx';

const WelcomeOfferGroup = () => {
  return (
    <>
      <Image
        alt='Welcome Offer'
        src={welcomeImg}
        className='absolute top-[-30px] left-1/2 -translate-x-1/2 z-20'
      />
      <Image
        alt='Coin'
        src={coin1}
        className={clsx(css.coin_1, 'absolute top-[50px] left-0 z-20')}
      />
      <Image
        alt='coin'
        src={coin2}
        className={clsx(css.coin_2, 'absolute top-[50px] right-0 z-20')}
      />
      <Image
        alt='coin'
        src={coin3}
        className={clsx(css.coin_3, 'absolute top-[80px] right-[35px] z-30')}
      />
      <Image
        alt='coin'
        src={coin4}
        className={clsx(css.coin_4, 'absolute top-[245px] right-[15px] z-10')}
      />
    </>
  );
};

export default WelcomeOfferGroup;
