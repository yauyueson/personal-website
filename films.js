/**
 * Films page: screening room + film strip. Film pages (films/*.html): the player.
 * Nothing loads from YouTube until a visitor presses Play; then a
 * youtube-nocookie iframe replaces the still. Without JS every link
 * simply opens the film on YouTube.
 *
 * Markup contract:
 *   .flm-player > a[data-yt][data-title]            the Play control
 *   .flm-strip a[data-yt][data-title][data-yt-title][data-date][data-datetime]
 *                [data-src][data-w][data-h]          one per film
 *   [data-title-struck]   on a film whose title is set as on its cover: "A, B" struck through
 *   #flm-title, #flm-date, #flm-yt-row, #flm-yt, #flm-watch   facts block
 *   .flm-note[data-film]       a film's own facts; sits in #flm-slot while it is on
 *                              the stage, otherwise in #flm-more (hidden with JS)
 */
(function () {
    'use strict';

    // Only films.html has a stage; a film's own page (films/*.html) has just a player.
    var stage = document.getElementById('flm-stage');

    function play(link) {
        var box = link.parentNode;
        var frame = document.createElement('iframe');
        frame.src = 'https://www.youtube-nocookie.com/embed/' + link.getAttribute('data-yt') + '?autoplay=1&rel=0';
        frame.title = link.getAttribute('data-title');
        frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        frame.allowFullscreen = true;
        box.replaceChildren(frame);
        frame.focus();
    }

    function stageFor(item) {
        var id = item.getAttribute('data-yt');
        var title = item.getAttribute('data-title');
        var src = item.getAttribute('data-src');
        var link = document.createElement('a');
        link.href = 'https://www.youtube.com/watch?v=' + id;
        link.setAttribute('data-yt', id);
        link.setAttribute('data-title', title);
        var pic = document.createElement('picture');
        var source = document.createElement('source');
        source.srcset = src + '.avif';
        source.type = 'image/avif';
        var img = document.createElement('img');
        img.src = src + '.jpg';
        img.alt = '';
        img.width = +item.getAttribute('data-w');
        img.height = +item.getAttribute('data-h');
        pic.append(source, img);
        var label = document.createElement('span');
        label.className = 'flm-play';
        label.textContent = 'Play';
        var sr = document.createElement('span');
        sr.className = 'sr-only';
        sr.textContent = ': ' + title;
        label.append(sr);
        link.append(pic, label);
        var player = document.createElement('div');
        player.className = 'flm-player';
        player.append(link);
        stage.replaceChildren(player);
    }

    // Title in the facts block. The comma of a struck title stays in the text
    // (screen readers, copy, search) and is only invisible.
    function setTitle(item) {
        var h = document.getElementById('flm-title');
        var title = item.getAttribute('data-title');
        if (!item.hasAttribute('data-title-struck')) {
            h.textContent = title;
            return;
        }
        var words = title.split(', ');
        var struck = document.createElement('span');
        struck.className = 'flm-struck';
        var comma = document.createElement('span');
        comma.className = 'flm-comma';
        comma.textContent = ',';
        struck.append(words[0], comma, ' ' + words[1]);
        h.replaceChildren(struck);
    }

    function setNotes(id) {
        var slot = document.getElementById('flm-slot');
        document.getElementById('flm-more').append(...slot.children);
        var note = document.querySelector('.flm-note[data-film="' + id + '"]');
        if (note) slot.append(note);
    }

    function select(item) {
        document.querySelectorAll('.flm-strip a').forEach(function (a) {
            a.setAttribute('aria-current', String(a === item));
        });
        stageFor(item);
        var id = item.getAttribute('data-yt');
        var title = item.getAttribute('data-title');
        var ytTitle = item.getAttribute('data-yt-title');
        setTitle(item);
        setNotes(id);
        var date = document.getElementById('flm-date');
        date.textContent = item.getAttribute('data-date');
        date.setAttribute('datetime', item.getAttribute('data-datetime'));
        var ytRow = document.getElementById('flm-yt-row');
        ytRow.hidden = ytTitle === title;
        document.getElementById('flm-yt').textContent = ytTitle;
        document.getElementById('flm-watch').href = 'https://www.youtube.com/watch?v=' + id;
        var top = stage.getBoundingClientRect().top;
        if (top < 0 || top > window.innerHeight * 0.5) {
            var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
            stage.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
        }
    }

    document.addEventListener('click', function (ev) {
        var link = ev.target.closest('a[data-yt]');
        if (!link || ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
        ev.preventDefault();
        if (link.closest('.flm-strip')) select(link);
        else play(link);
    });
})();
