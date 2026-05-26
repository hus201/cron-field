import { useEffect, useState } from 'react'
import TabList from './components/TabList';
import TabContainer from './components/TabContainer';

function CronField({ types = ['interval','exact','dow','dom'] , allowDelay = true }:CronFieldOptions) {
  const [type, setType] = useState(types[0]);
  const [repeatValue, setRepeatValue] = useState('');
  const [startDate, setStartDate] = useState('');
  const [summary, setSummary] = useState('');
  useEffect(() => { if(type=='exact') {setStartDate(''); }}, [type]);


  return (
  <div className="form-group" style={{ padding:"5px", }}>
    <label className="control-label col-md-2">Scheduling</label>
    <input type="hidden" name="repeat" value={repeatValue} />
    <input type="hidden" name="startDate" value={startDate} />
    <div className="col-md-10 shadow-lg" style={{ padding:"10px", borderRadius:"10px", }}>
        <TabList active={type} setType={setType} types={types} />
        <TabContainer
          type={type}
          setRepeatValue={setRepeatValue}
          setSummary={setSummary}
          setStartDate={setStartDate}
          allowDelay={allowDelay}
        />
        <div style={{display:'flex', alignItems:'center', paddingTop: '15px'}}>
          <span>{summary}</span>
        </div>
    </div>
  </div>
  )
}

export default CronField;
