/* eslint-disable @typescript-eslint/no-explicit-any */

import { useEffect, useState } from "react";
import ReactDatePicker from "react-datepicker";
import CheckBox from "../CheckBox";
import DelayConfig from "../DelayConfig";

function DayOfMonthTab(props : TabProps) {
  const [At, setAt] = useState(new Date());
  const [selected, setSelected] = useState<number[]>([1]);
  function reProduceRepeat() {
    const UTC_M = At.getUTCMinutes();
    const UTC_H = At.getUTCHours();
    const needsOffset = At.getUTCDay() != At.getDay();
    let selectedDays = selected;
    if(needsOffset) {
      selectedDays = selected.map(day=> {
        if(day == 1 ){
          return 28;
        }
        return day-1;
      })
    }
    const cron = `${UTC_M} ${UTC_H} ${selectedDays.join(',')} * *`;
    const rule = `cron: ${cron}`;
    props.setRepeatRule(rule);
    const M = At.getMinutes();
    const H = At.getHours();
    props.setSummery(`Every Month on the ${selected.join(',')} of it At ${H}:${M}`);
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
            {[1,2,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28].map(day => (
              <CheckBox isSelected={selected.includes(day)} value={day} label={`${day}`} toggleSelection={toggleSelection} />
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

export default DayOfMonthTab
