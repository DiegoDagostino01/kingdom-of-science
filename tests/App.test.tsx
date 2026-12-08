import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, expect, it, vi } from 'vitest';
import App from '../src/App';
import { useGameStore } from '../src/store/useGameStore';

// jsdom has no viewport, so the map renders fully zoomed out: all 445 cards and every routed line.
vi.setConfig({ testTimeout: 15_000 });

beforeEach(() => {
  localStorage.clear();
  useGameStore.getState().reset();
  useGameStore.getState().setSurvival(false);
});

it('unlocking an available node updates its state and the progress bar', async () => {
  const user = userEvent.setup();
  render(<App />);

  expect(screen.getByText('Civilisation restored: 0%')).toBeInTheDocument();
  await find(user, 'Fire');
  const fire = await screen.findByLabelText('Fire, Stone era, available');

  fireEvent.click(fire); // fireEvent: d3-zoom chokes on user-event's synthetic mousedown in jsdom
  await user.click(screen.getByRole('button', { name: 'Unlock Fire' }));

  expect(screen.getByRole('complementary', { name: 'Fire' })).toHaveTextContent('Unlocked');
  expect(screen.getByText('1/445 unlocked')).toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent('Fire unlocked.');
  // Pottery depends only on Fire, so it becomes available.
  expect(screen.getByRole('button', { name: /^Clay Pottery.*available/ })).toBeInTheDocument();
});

async function find(user: ReturnType<typeof userEvent.setup>, name: string) {
  await user.type(screen.getByLabelText('Find a technology'), name);
  await user.click(screen.getByRole('button', { name: 'Find' }));
}

it('locked nodes show info but no Unlock button', async () => {
  const user = userEvent.setup();
  render(<App />);
  await find(user, 'Furnace');
  expect(screen.getByRole('heading', { name: 'Furnace' })).toBeInTheDocument();
  expect(screen.queryByRole('button', { name: /^Unlock/ })).not.toBeInTheDocument();
});

it('selecting locked Glass shows missing prerequisites and pans to its highlighted node', async () => {
  const user = userEvent.setup();
  useGameStore.getState().unlock('fire');
  useGameStore.getState().unlock('lime');
  render(<App />);
  expect(screen.queryByLabelText('Glass, Optics era, locked')).toBeNull(); // off-screen, not mounted

  await find(user, 'Glass');

  expect(screen.getByRole('heading', { name: 'Still needed' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'Already built' })).toBeInTheDocument();
  expect(screen.getByRole('heading', { name: 'What this unlocks' })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /^Furnace.*locked/ })).toBeInTheDocument();
  expect(
    screen.getByRole('button', { name: /Lime \(from seashells\).*unlocked/ }),
  ).toBeInTheDocument();
  const glass = await screen.findByLabelText('Glass, Optics era, locked');
  expect(glass.querySelector('.tech-highlight')).not.toBeNull();
});
