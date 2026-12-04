(function () {
  'use strict';

  var NAV = [
    { label: 'Home', href: 'home.html' },
    {
      label: 'Discover',
      items: [
        ['About', 'about.html'],
        ['Attractions', 'attractions.html'],
        ['Things to Do', 'activities.html']
      ]
    },
    {
      label: 'Visit',
      items: [
        ['Food', 'food.html'],
        ['Stay', 'stay.html'],
        ['Travel Guide', 'guide.html']
      ]
    },
    {
      label: 'Our Trip',
      items: [
        ['Experiences', 'experiences.html'],
        ['Gallery', 'gallery.html']
      ]
    },
    { label: 'Contact', href: 'contact.html' }
  ];

  var MEMBERS = [
    'Bautista, Blake Cedric',
    'Terencio, Jhed Nicholai',
    'Rosanes, Jannicah Mielle',
    'Ruckaberle, Francis',
    'Perez, David'
  ];

  var page = location.pathname.split('/').pop() || 'home.html';

  function link(label, href) {
    return (
      '<a href="' + href + '"' +
      (href === page ? ' aria-current="page"' : '') +
      '>' + label + '</a>'
    );
  }

  var items = NAV.map(function (n) {
    if (n.href) {
      return '<li>' + link(n.label, n.href) + '</li>';
    }

    var active = n.items.some(function (i) {
      return i[1] === page;
    });

    return (
      '<li class="has-menu' + (active ? ' is-active' : '') + '">' +
      '<button type="button" aria-haspopup="true" aria-expanded="false">' +
      n.label +
      '</button>' +
      '<ul class="menu">' +
      n.items.map(function (i) {
        return '<li>' + link(i[0], i[1]) + '</li>';
      }).join('') +
      '</ul></li>'
    );
  }).join('');

  var sun =
    '<svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true">' +
    '<circle cx="12" cy="12" r="4"/>' +
    '<path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4' +
    'M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';

  var moon =
    '<svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true">' +
    '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';

  var header = document.getElementById('site-header');

  if (header) {
    header.className = 'site-header';
    header.setAttribute('role', 'banner');
    header.innerHTML =
      '<div class="bar">' +
      '<a class="logo" href="home.html">Discover Batanes</a>' +
      '<nav id="site-nav" aria-label="Main"><ul>' + items + '</ul></nav>' +
      '<button class="theme-toggle" type="button" aria-label="Switch to dark mode">' +
      sun + moon +
      '</button>' +
      '<button class="nav-toggle" type="button" aria-expanded="false" ' +
      'aria-controls="site-nav" aria-label="Menu"><span></span></button>' +
      '</div>';

    var navBtn = header.querySelector('.nav-toggle');
    var groups = header.querySelectorAll('.has-menu');
    var themeBtn = header.querySelector('.theme-toggle');
    var root = document.documentElement;

    navBtn.addEventListener('click', function () {
      var open = header.classList.toggle('nav-open');
      navBtn.setAttribute('aria-expanded', open);
    });

    function closeGroups(except) {
      groups.forEach(function (g) {
        if (g !== except) {
          g.classList.remove('open');
          g.querySelector('button').setAttribute('aria-expanded', 'false');
        }
      });
    }

    var hoverMode = window.matchMedia('(hover: hover) and (min-width: 921px)');

    function setOpen(g, open) {
      g.classList.toggle('open', open);
      g.querySelector('button').setAttribute('aria-expanded', open);
    }

    groups.forEach(function (g) {
      var b = g.querySelector('button');
      var timer;

      g.addEventListener('mouseenter', function () {
        if (!hoverMode.matches) {
          return;
        }

        clearTimeout(timer);
        closeGroups(g);
        setOpen(g, true);
      });

      g.addEventListener('mouseleave', function () {
        if (!hoverMode.matches) {
          return;
        }

        timer = setTimeout(function () {
          setOpen(g, false);
        }, 200);
      });

      b.addEventListener('click', function (e) {
        e.stopPropagation();

        var keyboard = e.detail === 0;

        if (hoverMode.matches && !keyboard) {
          setOpen(g, true);
          return;
        }

        setOpen(g, !g.classList.contains('open'));
        closeGroups(g);
      });

      b.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          closeGroups(g);
          setOpen(g, true);

          var links = g.querySelectorAll('.menu a');

          if (links.length) {
            (e.key === 'ArrowDown' ? links[0] : links[links.length - 1]).focus();
          }
        }
      });
    });

    document.addEventListener('click', function () {
      closeGroups();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var active = document.activeElement;
        var group = active && active.closest ? active.closest('.has-menu') : null;

        closeGroups();
        header.classList.remove('nav-open');
        navBtn.setAttribute('aria-expanded', 'false');

        if (group) {
          group.querySelector('button').focus();
        }
      }
    });

    function themeLabel() {
      var dark = root.getAttribute('data-theme') === 'dark';

      themeBtn.setAttribute(
        'aria-label',
        dark ? 'Switch to light mode' : 'Switch to dark mode'
      );
    }

    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';

      root.setAttribute('data-theme', next);

      try {
        localStorage.setItem('theme', next);
      } catch (e) {}

      themeLabel();
    });

    themeLabel();
  }

  var footer = document.getElementById('site-footer');

  if (footer) {
    footer.className = 'site-footer';
    footer.setAttribute('role', 'contentinfo');
    footer.innerHTML =
      '<strong>THE IVATAN EXPLORERS</strong><ul>' +
      MEMBERS.map(function (m) {
        return '<li>' + m + '</li>';
      }).join('') +
      '</ul>';
  }
})();
