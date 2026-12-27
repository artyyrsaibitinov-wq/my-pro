import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function useCinematicMotion(rootRef, ...dependencies) {
  useGSAP(() => {
    const root = rootRef.current;
    if (!root) return;

    const motion = gsap.matchMedia();
    motion.add({
      reduce: '(prefers-reduced-motion: reduce)',
      desktop: '(min-width: 760px)',
      compact: '(max-width: 759px)',
    }, (context) => {
      const { reduce, desktop } = context.conditions;
      const select = gsap.utils.selector(root);

      if (reduce) {
        gsap.set(select('.reveal, .heroText, .heroFoot, .detailTitle'), {
          autoAlpha: 1, clearProps: 'transform,clipPath',
        });
        gsap.set(select('.poster, .detailHero > img, .bespoke > img, .cardImg img'), {
          scale: 1, yPercent: 0,
        });
        return;
      }

      const home = root.querySelector('[data-motion="home"]');
      if (home) {
        const title = home.querySelector('h1');
        const eyebrow = home.querySelector('.eyebrow');
        const copy = home.querySelector('.heroText > p');
        const actions = home.querySelector('.heroActions');
        const footer = home.querySelector('.heroFoot');
        const poster = home.querySelector('.poster');
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
        intro.fromTo(poster, { scale: 1.09, clipPath: 'inset(0 0 100% 0)' }, { scale: 1, clipPath: 'inset(0 0 0% 0)', duration: 1.7, ease: 'power2.out' }, 0);
        intro.fromTo(eyebrow, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: .65 }, .15);
        intro.fromTo(title, { autoAlpha: 0, y: 42, clipPath: 'inset(0 0 100% 0)' }, { autoAlpha: 1, y: 0, clipPath: 'inset(0 0 0% 0)', duration: 1.05 }, .32);
        intro.fromTo(copy, { autoAlpha: 0, y: 22 }, { autoAlpha: 1, y: 0, duration: .72 }, .72);
        intro.fromTo(actions, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: .65 }, .88);
        intro.fromTo(footer, { autoAlpha: 0 }, { autoAlpha: 1, duration: .7 }, 1.08);
        if (desktop) {
          gsap.to(poster, { yPercent: 12, ease: 'none', scrollTrigger: {
            trigger: home, start: 'top top', end: 'bottom top', scrub: .6,
          } });
        }
      }

      gsap.utils.toArray('.reveal', root).forEach((element, index) => {
        if (element.closest('[data-motion="home"]')) return;
        gsap.fromTo(element,
          { autoAlpha: 0, y: desktop ? 38 : 20 },
          { autoAlpha: 1, y: 0, duration: .85, delay: desktop ? (index % 3) * .075 : 0, ease: 'power2.out',
            scrollTrigger: { trigger: element, start: 'top 88%', once: true } },
        );
        const image = element.querySelector('.cardImg img, .galleryImg img');
        if (image && desktop) {
          gsap.fromTo(image,
            { clipPath: 'inset(0 0 100% 0)', scale: 1.055 },
            { clipPath: 'inset(0 0 0% 0)', scale: 1, duration: 1.15, ease: 'power2.inOut',
              scrollTrigger: { trigger: element, start: 'top 88%', once: true } },
          );
        }
      });

      const detail = root.querySelector('[data-motion-model]');
      if (detail) {
        const image = detail.querySelector(':scope > img');
        const title = detail.querySelector('.detailTitle');
        gsap.fromTo(image, { scale: 1.085, clipPath: 'inset(0 0 100% 0)' }, { scale: 1, clipPath: 'inset(0 0 0% 0)', duration: 1.35, ease: 'power2.inOut' });
        gsap.fromTo(title, { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: .9, delay: .22, ease: 'power3.out' });
        if (desktop) gsap.to(image, { yPercent: 9, ease: 'none', scrollTrigger: {
          trigger: detail, start: 'top top', end: 'bottom top', scrub: .7,
        } });
      }

      if (desktop) {
        gsap.utils.toArray('.bespoke > img, .detailGallery > img', root).forEach((image) => {
          gsap.fromTo(image, { scale: 1.065, clipPath: 'inset(0 0 100% 0)' }, { scale: 1, clipPath: 'inset(0 0 0% 0)', ease: 'none', scrollTrigger: {
            trigger: image, start: 'top bottom', end: 'bottom top', scrub: .8,
          } });
        });
      }

      const cards = desktop ? gsap.utils.toArray('.cardImg', root) : [];
      const cleanups = cards.map((card) => {
        const image = card.querySelector('img');
        const move = (event) => {
          const box = card.getBoundingClientRect();
          const x = (event.clientX - box.left) / box.width - .5;
          const y = (event.clientY - box.top) / box.height - .5;
          gsap.to(image, { x: x * 9, y: y * 8, scale: 1.045, duration: .55, ease: 'power2.out', overwrite: true });
        };
        const reset = () => gsap.to(image, { x: 0, y: 0, scale: 1, duration: .75, ease: 'power3.out', overwrite: true });
        card.addEventListener('pointermove', move);
        card.addEventListener('pointerleave', reset);
        return () => { card.removeEventListener('pointermove', move); card.removeEventListener('pointerleave', reset); };
      });
      return () => cleanups.forEach((cleanup) => cleanup());
    });

    return () => motion.revert();
  }, { scope: rootRef, dependencies, revertOnUpdate: true });
}

