import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function useCinematicMotion(rootRef) {
  useGSAP(() => {
    const root = rootRef.current;
    if (!root) return;
    const mm = gsap.matchMedia();
    const select = gsap.utils.selector(root);

    mm.add({
      reduce: '(prefers-reduced-motion: reduce)',
      desktop: '(min-width: 760px)',
      compact: '(max-width: 759px)',
    }, ({ conditions }) => {
      const { reduce, desktop } = conditions;
      const progress = root.querySelector('.scroll-progress');
      const hero = root.querySelector('.hero');
      const shoe = root.querySelector('.hero-shoe');
      const horizontal = root.querySelector('.horizontal');
      const viewport = root.querySelector('.horizontal-viewport');
      const track = root.querySelector('.horizontal-track');

      if (reduce) {
        gsap.set(select('.reveal, .heroCopy, .hero-foot, .horizontal-card'), { autoAlpha: 1, clearProps: 'transform,clipPath' });
        gsap.set(progress, { scaleX: 0 });
        return;
      }

      ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => gsap.set(progress, { scaleX: self.progress }),
      });

      if (hero) {
        const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
        intro.fromTo(hero.querySelector('.heroCopy .eyebrow'), { autoAlpha: 0, x: -18 }, { autoAlpha: 1, x: 0, duration: .65 }, .15);
        intro.fromTo(hero.querySelector('h1'), { autoAlpha: 0, yPercent: 28, clipPath: 'inset(0 0 100% 0)' }, { autoAlpha: 1, yPercent: 0, clipPath: 'inset(0 0 0% 0)', duration: 1.1 }, .28);
        intro.fromTo(shoe, { autoAlpha: 0, scale: .86, rotate: -13 }, { autoAlpha: 1, scale: 1, rotate: -8, duration: 1.35, ease: 'power2.out' }, .22);
        intro.fromTo(hero.querySelector('.hero-desc'), { autoAlpha: 0, x: -22 }, { autoAlpha: 1, x: 0, duration: .6 }, .75);
        intro.fromTo(hero.querySelector('.hero-foot'), { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .5 }, 1);
        if (desktop) {
          gsap.to(shoe, { y: 105, rotate: -3, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: .8 } });
          gsap.to(hero.querySelector('.hero-grid'), { xPercent: 18, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: 1 } });
        }
      }

      const story = root.querySelector('.manifesto');
      if (story) {
        gsap.fromTo(story.querySelector('.manifesto-main h2'), { clipPath: 'inset(0 0 0 100%)', x: 70 }, { clipPath: 'inset(0 0 0 0%)', x: 0, ease: 'power2.out', scrollTrigger: { trigger: story, start: 'top 68%', end: 'center center', scrub: .8 } });
        gsap.fromTo(story.querySelector('.manifesto-image'), { clipPath: 'inset(12% 18% 12% 18%)', y: 45 }, { clipPath: 'inset(0% 0% 0% 0%)', y: 0, ease: 'none', scrollTrigger: { trigger: story.querySelector('.manifesto-image'), start: 'top 85%', end: 'center 50%', scrub: .8 } });
        gsap.to(story.querySelector('.manifesto-image img'), { scale: 1.22, yPercent: -7, ease: 'none', scrollTrigger: { trigger: story.querySelector('.manifesto-image'), start: 'top bottom', end: 'bottom top', scrub: .7 } });
      }

      const design = root.querySelector('.design');
      if (design) {
        gsap.fromTo(design.querySelector('.sectionHead h2'), { x: -70, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: design, start: 'top 62%', once: true } });
        gsap.fromTo(select('.hotspot'), { scale: .4, autoAlpha: 0 }, { scale: 1, autoAlpha: 1, stagger: .13, duration: .55, ease: 'back.out(1.35)', scrollTrigger: { trigger: design.querySelector('.interactive-shoe'), start: 'top 68%', once: true } });
        if (desktop) gsap.to(design.querySelector('.interactive-shoe > img'), { rotate: 2, y: -38, ease: 'none', scrollTrigger: { trigger: design, start: 'top bottom', end: 'bottom top', scrub: .8 } });
      }

      const tech = root.querySelector('.tech');
      if (tech) {
        gsap.fromTo(tech.querySelector('h2'), { clipPath: 'inset(0 0 100% 0)', y: 70 }, { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: tech, start: 'top 55%', once: true } });
        gsap.fromTo(select('.tech-item'), { x: 60, autoAlpha: 0 }, { x: 0, autoAlpha: 1, stagger: .12, duration: .7, ease: 'power3.out', scrollTrigger: { trigger: tech.querySelector('.tech-list'), start: 'top 75%', once: true } });
        if (desktop) gsap.to(tech.querySelector('.tech-image img'), { scale: 1.18, yPercent: -7, ease: 'none', scrollTrigger: { trigger: tech.querySelector('.tech-image'), start: 'top bottom', end: 'bottom top', scrub: .75 } });
      }

      if (desktop && horizontal && viewport && track) {
        const distance = () => Math.max(0, track.scrollWidth - viewport.clientWidth);
        gsap.to(track, { x: () => -distance(), ease: 'none', scrollTrigger: {
          trigger: horizontal,
          start: 'top top',
          end: () => `+=${distance()}`,
          scrub: 1,
          pin: horizontal,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        } });
        gsap.fromTo(horizontal.querySelector('.horizontal-intro'), { x: 0 }, { x: -140, opacity: .25, ease: 'none', scrollTrigger: { trigger: horizontal, start: 'top top', end: () => `+=${distance()}`, scrub: 1 } });
      }

      const colorway = root.querySelector('.colorway');
      if (colorway) {
        gsap.fromTo(colorway.querySelector('.colorway-left'), { x: -45, autoAlpha: 0 }, { x: 0, autoAlpha: 1, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: colorway, start: 'top 58%', once: true } });
        gsap.fromTo(colorway.querySelector('.colorway-stage'), { clipPath: 'circle(10% at 50% 50%)', rotate: 5 }, { clipPath: 'circle(75% at 50% 50%)', rotate: 0, duration: 1.1, ease: 'power2.out', scrollTrigger: { trigger: colorway, start: 'top 55%', once: true } });
      }

      const campaign = root.querySelector('.campaign');
      if (campaign) {
        gsap.fromTo(campaign.querySelector('.campaign-giant'), { xPercent: 26, autoAlpha: .12 }, { xPercent: -18, autoAlpha: .55, ease: 'none', scrollTrigger: { trigger: campaign, start: 'top bottom', end: 'bottom top', scrub: .8 } });
        gsap.to(campaign.querySelector('.campaign-image img'), { scale: 1.35, rotate: 4, ease: 'none', scrollTrigger: { trigger: campaign, start: 'top bottom', end: 'bottom top', scrub: .8 } });
      }

      const tiles = select('.gallery-tile');
      tiles.forEach((tile, index) => {
        const image = tile.querySelector('img');
        gsap.fromTo(tile, { clipPath: index % 2 ? 'inset(0 0 100% 0)' : 'inset(0 100% 0 0)', y: index % 2 ? 34 : 0 }, { clipPath: 'inset(0 0 0 0)', y: 0, duration: .9, ease: 'power3.inOut', scrollTrigger: { trigger: tile, start: 'top 82%', once: true } });
        tile.addEventListener('pointerenter', () => gsap.to(image, { scale: 1.1, rotate: index % 2 ? 1.5 : -1.5, duration: .65, ease: 'power3.out', overwrite: true }));
        tile.addEventListener('pointerleave', () => gsap.to(image, { scale: 1, rotate: 0, duration: .7, ease: 'power3.out', overwrite: true }));
      });

      const navLinks = [...root.querySelectorAll('.links a')];
      const navTriggers = navLinks.map((link) => {
        const section = root.querySelector(link.getAttribute('href'));
        if (!section) return null;
        return ScrollTrigger.create({ trigger: section, start: 'top 48%', end: 'bottom 48%', onToggle: ({ isActive }) => link.classList.toggle('is-active', isActive) });
      });

      const magnets = [...root.querySelectorAll('.final-button, .navCta')];
      const cleanups = magnets.map((button) => {
        const move = (event) => {
          const box = button.getBoundingClientRect();
          const x = event.clientX - box.left - box.width / 2;
          const y = event.clientY - box.top - box.height / 2;
          gsap.to(button, { x: x * .12, y: y * .18, duration: .32, ease: 'power3.out', overwrite: true });
        };
        const leave = () => gsap.to(button, { x: 0, y: 0, duration: .45, ease: 'power3.out', overwrite: true });
        button.addEventListener('pointermove', move);
        button.addEventListener('pointerleave', leave);
        return () => { button.removeEventListener('pointermove', move); button.removeEventListener('pointerleave', leave); };
      });

      return () => {
        cleanups.forEach((cleanup) => cleanup());
        navTriggers.forEach((trigger) => trigger?.kill());
      };
    });

    return () => mm.revert();
  }, { scope: rootRef, revertOnUpdate: true });
}
