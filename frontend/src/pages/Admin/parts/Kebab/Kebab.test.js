import { describe, it, expect, vi, afterEach } from 'vitest';
import { render, screen, fireEvent, cleanup } from '@testing-library/react';
import Kebab from './Kebab';

afterEach(cleanup);

const setup = () => {
  const onEdit = vi.fn();
  const onDelete = vi.fn();
  render(
    <Kebab
      name="Crocodile"
      items={[
        { label: 'Edit', onSelect: onEdit },
        false,
        { label: 'Delete', danger: true, onSelect: onDelete },
      ]}
    />,
  );
  return { onEdit, onDelete, trigger: screen.getByRole('button', { name: 'More actions for Crocodile' }) };
};

describe('Kebab', () => {
  it('opens a menu with Delete last, behind a separator', () => {
    const { trigger } = setup();
    fireEvent.click(trigger);
    expect(screen.getAllByRole('menuitem').map((b) => b.textContent)).toEqual(['Edit', 'Delete']);
    expect(screen.getAllByRole('separator')).toHaveLength(1);
  });

  it('runs the chosen action and closes', () => {
    const { trigger, onEdit } = setup();
    fireEvent.click(trigger);
    fireEvent.click(screen.getByRole('menuitem', { name: 'Edit' }));
    expect(onEdit).toHaveBeenCalledOnce();
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('closes on Escape and gives focus back to the button', () => {
    const { trigger } = setup();
    fireEvent.click(trigger);
    fireEvent.keyDown(document.activeElement || document.body, { key: 'Escape' });
    expect(screen.queryByRole('menu')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('closes on a click outside', () => {
    const { trigger } = setup();
    fireEvent.click(trigger);
    fireEvent.pointerDown(document.body);
    expect(screen.queryByRole('menu')).toBeNull();
  });
});
