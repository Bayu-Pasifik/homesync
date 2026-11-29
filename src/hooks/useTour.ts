import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { RefObject } from 'react';
import { scrollToPosition } from '../scroll/smoothScroll';
import { experience, goTo, isTouring } from '../state/experience';
import { motion } from '../state/motion';
import { dataSource } from '../sim';
import { houseState } from '../timeline/house';
import { isFocused, localProgress, SECTIONS, sectionAt } from '../timeline/sections';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Scroll distance of the whole tour, in screens (13.5 screens including the first). */
const SCREENS = 12.5;
const SUMMARY_START = SECTIONS.find((s) => s.id === 'summary')!.range[0];

let trigger: ScrollTrigger | undefined;

function sync() {
  const { phase } = experience.get();
  const section = sectionAt(motion.progress);
  const { id } = SECTIONS[section]!;
  experience.set({
    section,
    focused: isFocused(id, motion.progress),
    approaching: localProgress(id, motion.progress) < 0.5,
  });
  if (isTouring(phase)) goTo(motion.progress >= SUMMARY_START ? 'summary' : 'exploring');
  dataSource.send(houseState());
}

/** One pinned stage and one scrubbed master timeline drive the whole experience. */
export function useTour(stage: RefObject<HTMLElement | null>) {
  useGSAP(() => {
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: stage.current,
        start: 'top top',
        end: () => `+=${window.innerHeight * SCREENS}`,
        pin: true,
        scrub: 0.6,
        invalidateOnRefresh: true,
      },
    });
    timeline.fromTo(motion, { progress: 0 }, { progress: 1, ease: 'none', onUpdate: sync });
    trigger = timeline.scrollTrigger;
    return () => {
      trigger = undefined;
    };
  });
}

/** Scroll so that the tour sits at the given progress. */
export function jumpToProgress(progress: number) {
  if (!trigger) return;
  scrollToPosition(trigger.start + (trigger.end - trigger.start) * progress);
}
