import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';

import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import { WorkRecordsTable } from './WorkRecordsTable';

const mockRecords = [
  {
    id: 1,
    date: '2023-01-01',
    volume: 10,
    executorFullName: 'John Doe',
    workType: { id: 1, name: 'Plastering', unit: 'm2' },
  },
];

describe('WorkRecordsTable', () => {
  let container: HTMLElement | null = null;

  beforeEach(() => {
    container = document.createElement('div');
    document.body.appendChild(container);
  });

  afterEach(() => {
    if (container) {
      document.body.removeChild(container);
      container = null;
    }
  });

  it('renders records correctly', async () => {
    await act(async () => {
      createRoot(container!).render(
        <WorkRecordsTable
          records={mockRecords as any}
          sortOrder="DESC"
          onSortToggle={() => {}}
          onEdit={() => {}}
          onDelete={() => {}}
        />,
      );
    });

    expect(container!.textContent).toContain('Plastering');
    expect(container!.textContent).toContain('10');
    expect(container!.textContent).toContain('John Doe');
  });

  it('calls onSortToggle when clicking date header', async () => {
    const onSortToggle = vi.fn();
    await act(async () => {
      createRoot(container!).render(
        <WorkRecordsTable
          records={mockRecords as any}
          sortOrder="DESC"
          onSortToggle={onSortToggle}
          onEdit={() => {}}
          onDelete={() => {}}
        />,
      );
    });

    const header = Array.from(container!.querySelectorAll('*')).find((el) => /Дата/i.test(String(el.textContent)));
    await act(async () => {
      header?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });

    expect(onSortToggle).toHaveBeenCalled();
  });

  it('calls onDelete when delete button is pressed', async () => {
    const onDelete = vi.fn();
    await act(async () => {
      createRoot(container!).render(
        <WorkRecordsTable
          records={mockRecords as any}
          sortOrder="DESC"
          onSortToggle={() => {}}
          onEdit={() => {}}
          onDelete={onDelete}
        />,
      );
    });

    const buttons = Array.from(container!.querySelectorAll('button'));
    const deleteBtn = buttons[1];
    await act(async () => {
      deleteBtn?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });

    expect(onDelete).toHaveBeenCalledWith(1);
  });
});
