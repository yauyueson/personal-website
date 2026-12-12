/**
 * Drawing-set shell (family layer, shared with Datum).
 * Mobile Menu and the site plaque (sheet index of sites in the set).
 * No dependencies: works even if GSAP fails to load.
 *
 * Markup contract:
 *   .ds-strip
 *     button.ds-menu-btn[aria-controls=<nav id>]
 *     .ds-plaque > button.ds-plaque-btn[aria-controls=<panel id>] + .ds-plaque-panel[hidden]
 */
(function () {
    'use strict';

    var strip = document.querySelector('.ds-strip');
    if (!strip) return;

    var menuBtn = strip.querySelector('.ds-menu-btn');
    var plaqueBtn = strip.querySelector('.ds-plaque-btn');
    var plaquePanel = plaqueBtn && document.getElementById(plaqueBtn.getAttribute('aria-controls'));
    var nav = menuBtn && document.getElementById(menuBtn.getAttribute('aria-controls'));
    var narrow = window.matchMedia('(max-width: 900px)');

    function setMenu(open, returnFocus) {
        if (!menuBtn) return;
        menuBtn.setAttribute('aria-expanded', String(open));
        strip.classList.toggle('is-menu-open', open);
        if (open) setPlaque(false);
        if (!open && returnFocus) menuBtn.focus();
    }

    function setPlaque(open, returnFocus) {
        if (!plaqueBtn || !plaquePanel) return;
        plaqueBtn.setAttribute('aria-expanded', String(open));
        plaquePanel.hidden = !open;
        if (open) setMenu(false);
        if (!open && returnFocus) plaqueBtn.focus();
    }

    function isOpen(btn) {
        return btn && btn.getAttribute('aria-expanded') === 'true';
    }

    if (menuBtn && nav) {
        menuBtn.addEventListener('click', function () {
            setMenu(!isOpen(menuBtn));
        });
        // In-page anchors (About, Contact) close the menu after jumping
        nav.addEventListener('click', function (e) {
            if (e.target.closest('a')) setMenu(false);
        });
        // Leaving the narrow layout resets the menu so desktop nav is clean
        narrow.addEventListener('change', function () {
            setMenu(false);
        });
    }

    if (plaqueBtn && plaquePanel) {
        plaqueBtn.addEventListener('click', function () {
            setPlaque(!isOpen(plaqueBtn));
        });
    }

    document.addEventListener('keydown', function (e) {
        if (e.key !== 'Escape') return;
        if (isOpen(plaqueBtn)) setPlaque(false, true);
        else if (isOpen(menuBtn)) setMenu(false, true);
    });

    // Click or tab outside closes whichever panel is open
    function closeIfOutside(target) {
        if (isOpen(plaqueBtn) && !plaqueBtn.parentNode.contains(target)) setPlaque(false);
        if (isOpen(menuBtn) && !strip.contains(target)) setMenu(false);
    }

    document.addEventListener('click', function (e) {
        closeIfOutside(e.target);
    });
    document.addEventListener('focusin', function (e) {
        closeIfOutside(e.target);
    });
})();
