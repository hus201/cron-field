import ReactDOM from 'react-dom/client'
import CronFieldComponent from './CronField.tsx'
function CronField(selector:string, types:string[] | undefined, delay:boolean = true) {
  const root = document.querySelector(selector);
  ReactDOM.createRoot(root!).render(
    <CronFieldComponent  types={types}  allowDelay={delay} />
  );
}

(window as any).CronField = CronField;

