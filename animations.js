/**
 * Shared animation engine for the drawing-set pages (body.ds).
 * GSAP + ScrollTrigger (vendored). Everything is off under
 * prefers-reduced-motion; first-screen images are never hidden (LCP).
 */

(function () {
    'use strict';

    // Respect user preference for reduced motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // GSAP did not load: show everything style.css pre-hides, then stop
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        document.querySelectorAll('[data-reveal]').forEach(el => {
            el.style.opacity = 1;
            el.style.transform = 'none';
        });
        return;
    }

    // Register ScrollTrigger plugin
    gsap.registerPlugin(ScrollTrigger);

    /**
     * Scroll reveal: fade-up elements as they enter viewport
     */
    function initScrollReveal() {
        const revealElements = document.querySelectorAll('[data-reveal]');
        if (!revealElements.length) return;

        // Set initial states
        gsap.set(revealElements, { y: 50, opacity: 0 });

        // Batch reveal for staggered effect
        ScrollTrigger.batch(revealElements, {
            onEnter: (batch) => {
                gsap.to(batch, {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    ease: 'power3.out',
                    stagger: 0.12,
                    overwrite: true
                });
            },
            start: 'top 88%'
        });
    }

    /**
     * Drawing set — index: sheet captions settle in after the images paint.
     * Images are never hidden (LCP).
     * Skipped when the opening (intro.js) plays: that is the entrance.
     */
    function initIndexEntrance() {
        if (document.documentElement.hasAttribute('data-intro')) return;
        const caps = document.querySelectorAll('.idx-cap, .idx-also-cap, .idx-tb > div');
        if (!caps.length) return;
        gsap.from(caps, {
            y: 12,
            opacity: 0,
            duration: 0.7,
            ease: 'power3.out',
            stagger: 0.04,
            delay: 0.1,
            clearProps: 'transform,opacity'
        });
    }

    /**
     * Drawing set — project and article: title-block cells cascade in
     * beside the main drawing / title (which paint immediately as LCP).
     */
    function initSheetTitleBlock() {
        const cells = document.querySelectorAll('.prj-tb > *, .art-facts > *');
        if (!cells.length) return;
        gsap.from(cells, {
            y: 15,
            opacity: 0,
            duration: 0.6,
            ease: 'power3.out',
            stagger: 0.07,
            delay: 0.15,
            clearProps: 'transform,opacity'
        });
    }

    /**
     * Drawing set — each drawing below the fold is uncovered top-down,
     * like a sheet slid out of a flat file.
     */
    function initDrawingReveal() {
        document.querySelectorAll('.ds-drawing-img').forEach(frame => {
            gsap.fromTo(frame, { clipPath: 'inset(0 0 100% 0)' }, {
                clipPath: 'inset(0 0 0% 0)',
                duration: 0.9,
                ease: 'power3.inOut',
                scrollTrigger: {
                    trigger: frame,
                    start: 'top 88%',
                    toggleActions: 'play none none none'
                }
            });
        });
    }


    /**
     * Websites: the type on each lower screen settles in as it arrives.
     * The renders never move or hide; scrolling stays native.
     */
    function initStageType() {
        gsap.utils.toArray('.web-stage + .web-stage').forEach(stage => {
            gsap.from(stage.querySelectorAll('.web-figures dl > div, .web-steps li, .web-figures > p'), {
                y: 24,
                opacity: 0,
                duration: 0.7,
                ease: 'power3.out',
                stagger: 0.08,
                clearProps: 'transform,opacity',
                scrollTrigger: { trigger: stage, start: 'top 55%' }
            });
        });
    }

    /**
     * Initialize all animations based on page context
     */
    function init() {
        if (prefersReducedMotion) return;

        initScrollReveal();
        initIndexEntrance();
        initSheetTitleBlock();
        initDrawingReveal();
        initStageType();

        // Refresh ScrollTrigger after all images load
        window.addEventListener('load', () => {
            ScrollTrigger.refresh();
        });
    }

    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
