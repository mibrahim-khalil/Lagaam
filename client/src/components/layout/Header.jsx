import { useCallback, useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../ui/Icon.jsx';
import { Logo } from '../ui/Logo.jsx';
import { SubscribeButton } from '../ui/Subscribe.jsx';

// =========================================================================
// ⚙️ REPLACE THESE 3 LINES WITH YOUR REAL YOUTUBE DETAILS
// =========================================================================
const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@northwayguidepk?sub_confirmation=1';
const YOUTUBE_CHANNEL_ID = 'UCDpJU6XpQmbiYb7fZdFQQDA' ; // e.g., UCX6OQ3DkcsbYNE6H8uQQuVA
const YOUTUBE_API_KEY = 'AIzaSyC0Zi17YbyIFlkIy8QO8705sS9q72Xofi4';       // e.g., AIzaSy...
// =========================================================================

const VIDEO_PATHS = ['/videos', '/documentaries', '/podcasts', '/shorts'];

const LINKS = [
  { label: 'Home', to: '/', match: (p) => p === '/' },
  {
    label: 'Videos',
    to: '/videos',
    match: (p) => VIDEO_PATHS.includes(p) || p.startsWith('/watch'),
    children: [
      { to: '/videos', label: 'All videos', icon: 'search' },
      { to: '/documentaries', label: 'Documentaries', icon: 'film' },
      { to: '/podcasts', label: 'Podcasts', icon: 'mic' },
      { to: '/shorts', label: 'Shorts', icon: 'phone' },
    ],
  },
  { label: 'About', to: '/about', match: (p) => p === '/about' },
  { label: 'Support', to: '/support', match: (p) => p === '/support' },
  { label: 'Contact', to: '/contact', match: (p) => p === '/contact' },
];

function formatSubCount(num) {
  if (!num) return '0';
  if (num >= 1000000) return (num / 1000000).toFixed(2).replace(/\.00$/, '') + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return num.toString();
}

export default function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, on: false });
  const [ytSubs, setYtSubs] = useState(null);
  const items = useRef([]);

  const activeIndex = LINKS.findIndex((l) => l.match(pathname));

  // Automatically fetch live YouTube subscriber count
  useEffect(() => {
    async function fetchYouTubeSubs() {
      if (YOUTUBE_CHANNEL_ID && YOUTUBE_API_KEY) {
        try {
          const res = await fetch(
            `https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${YOUTUBE_CHANNEL_ID}&key=${YOUTUBE_API_KEY}`
          );
          const data = await res.json();
          if (data.items && data.items.length > 0) {
            setYtSubs(Number(data.items[0].statistics.subscriberCount));
          }
        } catch (err) {
          console.error('Error fetching YouTube subscriber count:', err);
        }
      }
    }
    fetchYouTubeSubs();
  }, []);

  const place = useCallback((index) => {
    const el = items.current[index];
    setIndicator(
      el ? { left: el.offsetLeft, width: el.offsetWidth, on: true } : (s) => ({ ...s, on: false })
    );
  }, []);

  useEffect(() => {
    place(activeIndex);
    const onResize = () => place(activeIndex);
    window.addEventListener('resize', onResize);
    document.fonts?.ready.then(() => place(activeIndex));
    return () => window.removeEventListener('resize', onResize);
  }, [activeIndex, place]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className={`nav${scrolled ? ' scrolled' : ''}${open ? ' menu-open' : ''}`}>
      <div className="nav-inner">
        <Link className="brand" to="/" aria-label="Home">
          <Logo />
        </Link>

        <button
          className="menu-btn"
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          className="nav-links"
          aria-label="Main"
          onPointerLeave={() => place(activeIndex)}
          onBlur={() => place(activeIndex)}
        >
          <span
            className={`nav-indicator${indicator.on ? ' on' : ''}`}
            style={{ left: indicator.left, width: indicator.width }}
            aria-hidden="true"
          />
          {LINKS.map((l, i) => {
            const active = i === activeIndex;
            const handlers = { onPointerEnter: () => place(i), onFocus: () => place(i) };
            if (l.children) {
              return (
                <div
                  key={l.label}
                  className={`has-sub${active ? ' active' : ''}`}
                  ref={(el) => { items.current[i] = el; }}
                  {...handlers}
                >
                  <Link to={l.to}>{l.label} <Icon name="right" /></Link>
                  <div className="sub">
                    {l.children.map((c) => (
                      <Link key={c.to} to={c.to}><Icon name={c.icon} />{c.label}</Link>
                    ))}
                  </div>
                </div>
              );
            }
            return (
              <Link
                key={l.label}
                to={l.to}
                className={active ? 'active' : ''}
                ref={(el) => { items.current[i] = el; }}
                {...handlers}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="nav-right">
          <span className="sub-count">
            <strong>{ytSubs ? formatSubCount(ytSubs) : '89'}</strong> subscribers
          </span>
          <SubscribeButton label="Subscribe" small arrow={false} />
        </div>
      </div>
    </header>
  );
}