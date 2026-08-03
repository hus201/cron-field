import { useEffect, useState } from 'react';
import TabList from './components/TabList';
import TabContainer from './components/TabContainer';
import type { CronFieldProps, CronFieldType } from './types';

function CronField({
  types = ['interval', 'exact', 'dow', 'dom'],
  allowDelay = true,
  onChange,
  className,
}: CronFieldProps) {
  const [type, setType] = useState<CronFieldType>(types[0]);
  const [repeatValue, setRepeatValue] = useState('');
  const [startDate, setStartDate] = useState('');
  const [summary, setSummary] = useState('');

  useEffect(() => {
    if (type === 'exact') {
      setStartDate('');
    }
  }, [type]);

  useEffect(() => {
    onChange?.({ repeatValue, startDate, summary });
  }, [repeatValue, startDate, summary, onChange]);

  return (
    <div className={className} style={{ padding: '5px' }}>
      <TabList active={type} setType={setType} types={types} />
      <TabContainer
        type={type}
        setRepeatValue={setRepeatValue}
        setSummary={setSummary}
        setStartDate={setStartDate}
        allowDelay={allowDelay}
      />
      {summary && (
        <div style={{ display: 'flex', alignItems: 'center', paddingTop: '15px' }}>
          <span>{summary}</span>
        </div>
      )}
    </div>
  );
}

export default CronField;
