/**
 * Homepage opening: the two bars of the mark part, the sheet is uncovered
 * between them, and they land as the left and right rules of the frame.
 *
 * Runs only when the inline script in index.html's <head> has set
 * <html data-intro="play"> (first visit, or ?intro=1). That script also owns
 * the 3s fallback, so if this file never arrives the page still shows.
 * The page underneath is never touched: a white cover with a hole sits on top.
 * Native Web Animations only; does not wait for GSAP.
 */
(function () {
    'use strict';

    var HOLD = 350;    // the mark stands still
    var LATE = 550;    // on screen this long before we could start: too late, show the page
    var MOVE = 1450;   // the bars part
    var LIMIT = 3000;  // from first paint to the bare page, whatever happens
    var EASE = 'cubic-bezier(0.65, 0, 0.25, 1)';   // heavy start, long settle, no overshoot

    var root = document.documentElement;
    var overlay = document.querySelector('.intro');
    var SKIP = ['touchstart', 'wheel', 'keydown', 'focusin', 'scroll'];
    var running = [];
    var timer, size;

    function viewport() {
        return window.innerWidth + 'x' + window.innerHeight;
    }

    function onResize() {
        if (viewport() !== size) finish();
    }

    // Is this point on the part of the sheet that shows right now? Reads the
    // opening's corners off the cover as currently drawn (see cover()).
    function uncovered(x, y) {
        var part = function (name) { return getComputedStyle(overlay.querySelector('.intro-' + name)); };
        var n = (part('cover').clipPath.match(/-?[\d.]+(?=px)/g) || []).map(Number);
        if (n.length < 26 || part('paper').opacity > 0.5) return false;   // still the bare mark
        var tl = [n[12], n[13]], tr = [n[14], n[15]], bottom = n[19];
        var top = tl[1] + (tr[1] - tl[1]) * (x - tl[0]) / (tr[0] - tl[0]);
        return x > tl[0] && x < tr[0] && y > top && y < bottom;
    }

    // Drops the click that belongs to the press just made, and only that one
    function swallowClick() {
        function drop(e) {
            e.preventDefault();
            e.stopImmediatePropagation();
            stop();
        }
        function stop() {
            ['click', 'auxclick'].forEach(function (type) { window.removeEventListener(type, drop, true); });
            ['pointerdown', 'pointercancel', 'keydown'].forEach(function (type) { window.removeEventListener(type, stop, true); });
            window.removeEventListener('pointerup', release, true);
        }
        function release() {
            setTimeout(stop, 400);   // a press that never became a click
        }
        ['click', 'auxclick'].forEach(function (type) { window.addEventListener(type, drop, true); });
        // Any newer input is the visitor's next action: leave it alone
        ['pointerdown', 'pointercancel', 'keydown'].forEach(function (type) { window.addEventListener(type, stop, true); });
        window.addEventListener('pointerup', release, true);
    }

    // A press on the sheet goes through to it; on the white or the bars it only skips
    function onPress(e) {
        if (!uncovered(e.clientX, e.clientY)) swallowClick();
        finish();
    }

    // Straight to the finished page. Safe to call at any time, more than once.
    function finish() {
        clearTimeout(timer);
        clearTimeout(window.introTimer);
        root.setAttribute('data-intro', 'done');
        SKIP.forEach(function (type) {
            window.removeEventListener(type, finish, true);
        });
        window.removeEventListener('pointerdown', onPress, true);
        window.removeEventListener('resize', onResize);
        window.removeEventListener('pagehide', finish);
        window.removeEventListener('beforeprint', finish);
        document.removeEventListener('visibilitychange', finish);
        running.forEach(function (a) {
            a.onfinish = null;
            a.cancel();
        });
        running = [];
    }

    function polygon(points, rule) {
        return 'polygon(' + (rule ? rule + ', ' : '') + points.map(function (p) {
            return p[0].toFixed(3) + 'px ' + p[1].toFixed(3) + 'px';
        }).join(', ') + ')';
    }

    // Each shape is [from, to] with the same corners in the same order, and all
    // share one curve, so bars and opening stay locked together on every frame.
    function shapes() {
        var box = overlay.getBoundingClientRect();
        var mark = overlay.querySelector('svg').getBoundingClientRect();
        var frame = document.querySelector('.ds-border');
        var sheet = document.querySelector('.idx');
        var f = frame.getBoundingClientRect();
        var u = mark.width / 38;
        var rule = parseFloat(getComputedStyle(frame).borderLeftWidth);

        // Browsers draw borders on whole device pixels; land on the same ones
        function snap(v) {
            var dpr = window.devicePixelRatio || 1;
            return Math.round(v * dpr) / dpr;
        }

        var left = snap(f.left), right = snap(f.right), top = snap(f.top);

        // Desktop: the first sheet closes on its own rule, and the side rules stop
        // where the paper gap (.idx::after) begins. Phones: the frame runs on past
        // the screen, so everything ends just below its edge.
        var closed = parseFloat(getComputedStyle(sheet).marginBottom) > 0;
        var bottom = snap(closed ? sheet.getBoundingClientRect().bottom : f.bottom);
        var foot = closed ? snap(bottom - rule + parseFloat(getComputedStyle(sheet, '::after').marginTop)) : bottom;
        var below = box.height + 2 * rule;
        bottom = Math.min(bottom, below);
        foot = Math.min(foot, below);

        function at(x, y) {
            return [mark.left + x * u, mark.top + y * u];
        }

        // The opening between the bars' inner corners. It runs on to the middle
        // of each bar, so the bar itself covers the edge and no seam can show.
        // `trim` pulls the top and bottom in by the width of the frame rule.
        function opening(c, trim) {
            var t = trim || 0;
            return [
                [c.l, c.tl[1] + t], [c.tl[0], c.tl[1] + t], [c.tr[0], c.tr[1] + t], [c.r, c.tr[1] + t],
                [c.r, c.y - t], [c.l, c.y - t], [c.l, c.tl[1] + t]
            ];
        }

        // White everywhere except the opening
        function cover(c) {
            var W = box.width, H = box.height;
            return polygon([[0, 0], [W, 0], [W, H], [0, H], [0, 0]].concat(opening(c), [[0, 0]]), 'evenodd');
        }

        // The sheet's top and bottom rules, strung between the bars
        function edges(c) {
            return polygon(opening(c).concat(opening(c, rule), [[c.l, c.tl[1]]]), 'evenodd');
        }

        var from = { l: at(5.5, 0)[0], r: at(32.5, 0)[0], tl: at(11, 6), tr: at(27, 24), y: at(0, 80)[1] };
        var to = {
            l: left + rule / 2, r: right - rule / 2,
            tl: [left + rule, top], tr: [right - rule, top], y: bottom
        };

        return {
            left: [
                polygon([at(0, 0), at(11, 6), at(11, 80), at(0, 80)]),
                polygon([[left, top], [left + rule, top], [left + rule, foot], [left, foot]])
            ],
            right: [
                polygon([at(27, 24), at(38, 18), at(38, 80), at(27, 80)]),
                polygon([[right - rule, top], [right, top], [right, foot], [right - rule, foot]])
            ],
            cover: [cover(from), cover(to)],
            edges: [edges(from), edges(to)]
        };
    }

    function animate(el, keyframes, delay, duration, easing) {
        var a = el.animate(keyframes, { delay: delay, duration: duration, easing: easing || 'linear', fill: 'both' });
        running.push(a);
        return a;
    }

    function start() {
        if (root.getAttribute('data-intro') !== 'play') return;
        try {
            // The mark may have been on screen for a while already (slow script)
            var paint = performance.getEntriesByType('paint')[0];
            var shown = overlay.hasAttribute('data-replay') || !paint ? 0 : performance.now() - paint.startTime;
            if (window.scrollY > 0 || shown > LATE) return finish();
            var hold = Math.max(0, HOLD - shown);

            clearTimeout(window.introTimer);
            timer = setTimeout(finish, LIMIT - shown);

            var s = shapes();
            var part = function (name) { return overlay.querySelector('.intro-' + name); };
            var bar = animate(part('left'), { clipPath: s.left }, hold, MOVE, EASE);
            animate(part('right'), { clipPath: s.right }, hold, MOVE, EASE);
            animate(part('cover'), { clipPath: s.cover }, hold, MOVE, EASE);
            animate(part('edges'), { clipPath: s.edges }, hold, MOVE, EASE);
            // The gap inside the mark is white paper; the sheet comes up in it as the bars leave
            animate(part('paper'), { opacity: [1, 0] }, hold + 180, 220);
            animate(part('edges'), { opacity: [0, 1] }, hold + 180, 220);
            animate(overlay.querySelector('svg'), { opacity: [0, 0] }, 0, 1);
            // The small mark in the nav strip returns once the bars have landed
            animate(document.querySelector('.ds-who svg'), { opacity: [0, 1] }, hold + MOVE - 220, 220);
            bar.onfinish = finish;
        } catch (e) {
            finish();
        }
    }

    function play() {
        if (!overlay || !overlay.animate) return finish();
        size = viewport();
        // Any input ends the intro. Keys, wheel and touch scrolling still reach the
        // page; a press on the white does not open the link hidden under it.
        overlay.style.pointerEvents = 'none';
        window.addEventListener('pointerdown', onPress, true);
        SKIP.forEach(function (type) {
            window.addEventListener(type, finish, { capture: true, passive: true });
        });
        window.addEventListener('resize', onResize);
        window.addEventListener('pagehide', finish);
        window.addEventListener('beforeprint', finish);
        document.addEventListener('visibilitychange', finish);
        // Two frames: the still mark is on screen before the hold is counted
        requestAnimationFrame(function () {
            requestAnimationFrame(start);
        });
    }

    // For the preview page's replay button
    window.replayIntro = function () {
        finish();
        window.scrollTo({ top: 0, behavior: 'instant' });
        overlay.setAttribute('data-replay', '');
        root.setAttribute('data-intro', 'play');
        requestAnimationFrame(play);
    };

    if (root.getAttribute('data-intro') === 'play') play();
})();
