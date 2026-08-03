# cron-field

A React component for building cron expressions and exact-date schedule rules.

## Installation

```bash
npm install cron-field react-datepicker
```

`react` and `react-dom` are peer dependencies.

## Usage

```tsx
import { CronField, type CronFieldValue } from 'cron-field';
import 'react-datepicker/dist/react-datepicker.css';
import 'cron-field/style.css';

function App() {
  const handleChange = (value: CronFieldValue) => {
    console.log(value.repeatValue); // e.g. "cron: 0 9 */1 * *"
    console.log(value.startDate);   // optional delayed start date
    console.log(value.summary);   // human-readable summary
  };

  return (
    <CronField
      types={['interval', 'exact', 'dow', 'dom']}
      allowDelay
      onChange={handleChange}
    />
  );
}
```

## Plain HTML

You can also use cron-field in a normal HTML page without a bundler. Load React from a CDN, then the IIFE bundle:

```html
<link rel="stylesheet" href="https://unpkg.com/react-datepicker/dist/react-datepicker.css" />
<link rel="stylesheet" href="node_modules/cron-field/dist/style.css" />

<div id="cron-field"></div>

<script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
<script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
<script src="node_modules/cron-field/dist/cron-field.iife.js"></script>
<script>
  window.addEventListener('load', function () {
    CronField.mount('#cron-field', {
      types: ['interval', 'exact', 'dow', 'dom'],
      allowDelay: true,
      onChange: function (value) {
        console.log(value.repeatValue);
        console.log(value.startDate);
        console.log(value.summary);
      },
    });
  });
</script>
```

See `examples/html/index.html` for a working example (run `npm run build` first, then copy `dist/style.css` and `dist/cron-field.iife.js` alongside the HTML file).

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `types` | `CronFieldType[]` | `['interval', 'exact', 'dow', 'dom']` | Which schedule tabs to show |
| `allowDelay` | `boolean` | `true` | Show delayed start date option |
| `onChange` | `(value: CronFieldValue) => void` | — | Called when the schedule changes |
| `className` | `string` | — | CSS class for the root element |

## Schedule types

- **interval** — repeat every N days, week, or month at a given time
- **exact** — run once at a specific date and time
- **dow** — run on selected days of the week
- **dom** — run on selected days of the month

## Development

```bash
npm install
npm run build
```

## License

[MIT](LICENSE)
