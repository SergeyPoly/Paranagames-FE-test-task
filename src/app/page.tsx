import Image from 'next/image';
import SpineHero from '@/components/SpineHero';
import PromButton from '@/components/PromButton/PromButton';
import lobby1 from '@/assets/lobby-trigger-1.avif';
import lobby2 from '@/assets/lobby-trigger-2.avif';

export default function Home() {
  return (
    <main className='bg-main min-h-[100dvh] max-lg:pb-12 lg:pb-16'>
      <section className='bg-cover max-sm:bg-center bg-top bg-[url("../assets/background.avif")] w-full h-[344px] sm:h-[418px] pt-4 px-4 max-w-[2560px] mx-auto z-30 sticky top-[-184px] sm:top-[-258px]'>
        <SpineHero />

        <div className='lg:w-[1000px] w-full mx-auto relative h-[328px] sm:h-[402px]'>
          <div className='absolute left-0 bottom-0'>
            <div className='flex flex-col gap-2.5 sm:gap-3 items-center lg:w-[118px] mb-2 sm:mb-3'>
              <PromButton initialSeconds={36 * 3600}>
                <Image
                  className='mx-auto w-[70px] max-sm:w-[64px]'
                  src={lobby1}
                  alt='Pick Your Path'
                />
              </PromButton>
              <PromButton initialSeconds={24 * 3600}>
                <Image
                  className='mx-auto w-[70px] max-sm:w-[64px]'
                  src={lobby2}
                  alt='Welcome Offer'
                />
              </PromButton>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
