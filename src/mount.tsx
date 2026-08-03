import { createRoot, type Root } from 'react-dom/client';
import CronField from './CronField';
import type { CronFieldProps } from './types';

const roots = new Map<Element, Root>();

export function mount(target: string | Element, options?: CronFieldProps): () => void {
  const element = typeof target === 'string' ? document.querySelector(target) : target;
  if (!element) {
    throw new Error('CronField: target element not found');
  }

  let root = roots.get(element);
  if (!root) {
    root = createRoot(element);
    roots.set(element, root);
  }

  root.render(<CronField {...options} />);
  return () => unmount(element);
}

export function unmount(target: string | Element): void {
  const element = typeof target === 'string' ? document.querySelector(target) : target;
  if (!element) {
    return;
  }

  const root = roots.get(element);
  if (root) {
    root.unmount();
    roots.delete(element);
  }
}
