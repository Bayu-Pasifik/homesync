import { type RefObject, useEffect, useRef } from 'react';
import { anchor } from '../state/anchor';
import './LeaderLine.css';

interface Props {
  panel: RefObject<HTMLElement | null>;
  visible: boolean;
}

const WIDE = 800;

/** Thin elbow line from the panel to the device. Updated outside React. */
export function LeaderLine({ panel, visible }: Props) {
  const svg = useRef<SVGSVGElement>(null);
  const path = useRef<SVGPathElement>(null);
  const dot = useRef<SVGCircleElement>(null);

  useEffect(() => {
    if (!visible) return;
    let frame = 0;
    const draw = () => {
      const card = panel.current;
      if (card && svg.current && path.current && dot.current) {
        const wide = window.innerWidth >= WIDE;
        // Layout values ignore the entry transform, so the line does not wobble.
        const startX = wide ? card.offsetLeft + card.offsetWidth : window.innerWidth / 2;
        // On wide screens the card is centred with translate -50%, hence the offset.
        const startY = wide ? card.offsetTop - card.offsetHeight * 0.2 : card.offsetTop;
        const clear = wide ? anchor.x > startX + 24 : anchor.y < startY - 24;
        svg.current.style.visibility = anchor.visible && clear ? 'visible' : 'hidden';
        const elbow = wide
          ? `L ${startX + (anchor.x - startX) * 0.35} ${startY}`
          : `L ${startX} ${startY - (startY - anchor.y) * 0.35}`;
        path.current.setAttribute('d', `M ${startX} ${startY} ${elbow} L ${anchor.x} ${anchor.y}`);
        dot.current.setAttribute('cx', String(anchor.x));
        dot.current.setAttribute('cy', String(anchor.y));
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [panel, visible]);

  return (
    <svg ref={svg} className={`leader ${visible ? 'is-visible' : ''}`} aria-hidden="true">
      <path ref={path} pathLength={1} />
      <circle ref={dot} r={6} />
    </svg>
  );
}
