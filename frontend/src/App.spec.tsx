import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import App from './App';
import * as api from './api';

vi.mock('./api', () => ({
  workRecordsApi: {
    getAll: vi.fn().mockResolvedValue({ data: [] }),
    create: vi.fn(),
    update: vi.fn(),
    delete: vi.fn(),
  },
  workTypesApi: {
    getAll: vi.fn().mockResolvedValue({ data: [] }),
  },
}));

describe('App', () => {
  let container: HTMLElement | null = null;

  beforeEach(() => {
    vi.clearAllMocks();
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    if (container) {
      document.body.removeChild(container);
      container = null;
    }
  });

  it('renders the header and load data on mount', async () => {
    await act(async () => {
      createRoot(container!).render(<App />);
    });

    expect(container!.textContent).toContain('Журнал строительных работ');
    expect((api as any).workRecordsApi.getAll).toHaveBeenCalledWith('DESC');
    expect((api as any).workTypesApi.getAll).toHaveBeenCalled();
  });

  it('opens the modal when add button is clicked', async () => {
    await act(async () => {
      createRoot(container!).render(<App />);
    });

    const btn = Array.from(container!.querySelectorAll('button')).find((b) =>
      String(b.textContent).includes('Добавить запись'),
    );

    expect(btn).toBeTruthy();

    await act(async () => {
      btn!.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });

    expect(container!.textContent).toContain('Добавить запись');
  });
});