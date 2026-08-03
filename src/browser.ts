import { mount, unmount } from './mount';

export { mount, unmount };

declare global {
  interface Window {
    CronField: {
      mount: typeof mount;
      unmount: typeof unmount;
    };
  }
}

window.CronField = { mount, unmount };
