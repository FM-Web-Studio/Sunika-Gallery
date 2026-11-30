import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import ui from './Kebab.module.css';

// Only one menu may be open at a time, so opening one closes whichever was open before.
let closeOpenMenu = null;

const WIDTH = 200;

// The three-dot menu every admin list uses for its item actions. Danger items (Delete) go last,
// behind a separator. name is the item's name, for the button's accessible label.
const Kebab = ({ items, name }) => {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState(null);
  const trigger = useRef(null);
  const menu = useRef(null);
  const shown = items.filter(Boolean);
  const label = `More actions for ${name || 'this item'}`;

  useLayoutEffect(() => {
    if (!open || !trigger.current) return;
    const r = trigger.current.getBoundingClientRect();
    const height = menu.current?.offsetHeight || shown.length * 40 + 8;
    const below = r.bottom + 6 + height < window.innerHeight;
    setPos({
      top: below ? r.bottom + 6 : Math.max(8, r.top - height - 6),
      left: Math.max(8, Math.min(r.right - WIDTH, window.innerWidth - WIDTH - 8)),
    });
  }, [open, shown.length]);

  useEffect(() => {
    if (!open) return undefined;
    const close = () => setOpen(false);
    if (closeOpenMenu && closeOpenMenu !== close) closeOpenMenu();
    closeOpenMenu = close;
    const onDown = (e) => {
      if (!menu.current?.contains(e.target) && !trigger.current?.contains(e.target)) close();
    };
    // Caught first and stopped, so Escape inside a dialog closes only the menu, not the dialog too.
    const onKey = (e) => {
      if (e.key === 'Escape') { e.stopPropagation(); close(); trigger.current?.focus(); }
    };
    // Close once the page scrolls the button away; a few pixels of leftover momentum scroll should not.
    const startTop = trigger.current?.getBoundingClientRect().top ?? 0;
    let lastTop = startTop;
    const onScroll = () => {
      const top = trigger.current?.getBoundingClientRect().top ?? startTop;
      if (Math.abs(top - startTop) > 24) { close(); return; }
      const moved = top - lastTop;
      lastTop = top;
      if (moved) setPos((p) => p && { ...p, top: p.top + moved });
    };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey, true);
    window.addEventListener('scroll', onScroll, true);
    window.addEventListener('resize', close);
    return () => {
      if (closeOpenMenu === close) closeOpenMenu = null;
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey, true);
      window.removeEventListener('scroll', onScroll, true);
      window.removeEventListener('resize', close);
    };
  }, [open]);

  useEffect(() => {
    if (open && pos) menu.current?.querySelector('[role="menuitem"]')?.focus();
  }, [open, pos]);

  const onMenuKey = (e) => {
    const buttons = [...menu.current.querySelectorAll('[role="menuitem"]')];
    const i = buttons.indexOf(document.activeElement);
    const move = {
      ArrowDown: (i + 1) % buttons.length,
      ArrowUp: (i - 1 + buttons.length) % buttons.length,
      Home: 0,
      End: buttons.length - 1,
    }[e.key];
    if (move !== undefined) {
      e.preventDefault();
      buttons[move]?.focus();
    } else if (e.key === 'Tab') {
      // The menu lives at the end of the page, so Tab would jump far away; go back to the button instead.
      e.preventDefault();
      setOpen(false);
      trigger.current?.focus();
    }
  };

  const onTriggerKey = (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setOpen(true); }
  };

  if (!shown.length) return null;

  const firstDanger = shown.findIndex((item) => item.danger);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        className={ui.trigger}
        onClick={(e) => { e.stopPropagation(); setOpen((v) => !v); }}
        onKeyDown={onTriggerKey}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={label}
        title={label}
      >
        <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <circle cx="10" cy="4" r="1.7" />
          <circle cx="10" cy="10" r="1.7" />
          <circle cx="10" cy="16" r="1.7" />
        </svg>
      </button>
      {open && createPortal(
        <div
          ref={menu}
          className={ui.menu}
          role="menu"
          aria-label={label}
          style={pos ? { top: pos.top, left: pos.left } : { visibility: 'hidden' }}
          onKeyDown={onMenuKey}
        >
          {shown.map((item, i) => (
            <Fragment key={item.label}>
              {i === firstDanger && i > 0 && <div className={ui.separator} role="separator" />}
              <button
                type="button"
                role="menuitem"
                className={`${ui.item} ${item.danger ? ui.danger : ''}`}
                onClick={(e) => { e.stopPropagation(); setOpen(false); trigger.current?.focus(); item.onSelect(); }}
              >
                {item.icon && <item.icon aria-hidden="true" />}
                {item.label}
              </button>
            </Fragment>
          ))}
        </div>,
        document.body,
      )}
    </>
  );
};

export default Kebab;
