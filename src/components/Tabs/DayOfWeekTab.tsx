import { useEffect, useState } from "react";
import ReactDatePicker from "react-datepicker";
import CheckBox from "../CheckBox";
import DelayConfig from "../DelayConfig";
import type { TabProps } from '../../types';

const DaysOfWeek = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function DayOfWeekTab(props: TabProps) {
  const [At, setAt] = useState(new Date());
  const [selected, setSelected] = useState<number[]>([0]);
  function reProduceRepeat() {
    const UTC_M = At.getUTCMinutes();
    const UTC_H = At.getUTCHours();
    const M = At.getMinutes();
    const H = At.getHours();
    const needsOffset = At.getUTCDay() != At.getDay();
    let selectedDays = selected;
    if(needsOffset) {
      selectedDays = selected.map(day=> {
        if(day == 0 ){
          return 6;
        }
        return day-1;
      })
    }
    const cron = `${UTC_M} ${UTC_H} * * ${selectedDays.join(',')}`;
    const rule = `cron: ${cron}`;
    props.setRepeatRule(rule);
    props.setSummary(`Every ${selected.map(val => DaysOfWeek[val]).join(',')} At ${H}:${M}`);
  }
  function onDateChange(date:any) {
    setAt(date!);
    reProduceRepeat();
  }
  function toggleSelection(num:number) {
    if(selected.includes(num)) {
      setSelected(selected.filter(snum=>snum!=num));
    }else {
      setSelected([...selected,num])
    }
  }
  useEffect(reProduceRepeat);
  return (
    <div className="tab-pane fade show active" style={{display:'flex', flexDirection:'column', gap:'10px'}}>
      <div style={{ display:"flex", flexWrap:'wrap', gap:"10px", alignItems:"center", }}>
            <span>Every</span>
            {DaysOfWeek.map((day, index) => (
              <CheckBox key={index} isSelected={selected.includes(index)} value={index} label={day} toggleSelection={toggleSelection} />
            ))}
        </div>
      <div style={{ display:"flex", gap:"10px", alignItems:"center", }}>
            <span>At</span>
                <ReactDatePicker
                    className="form-control"
                    selected={At}
                    onChange={onDateChange}
                    showTimeSelect
                    showTimeSelectOnly
                    dateFormat="HH:mm"
                />
      </div>
      {props.allowDelay &&
            <DelayConfig setStartDate={props.setStartDate} />
      }
    </div>
  );
}

export default DayOfWeekTab


