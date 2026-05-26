/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import './datepicker.css';
import DelayConfig from "../DelayConfig";

function IntervalTab(props : TabProps) {
    const [intervalType, setIntervalType] = useState('day');
    const [quantity, setQuantity] = useState(1);
    const [At, setAt] = useState(new Date());

    function reProduceRepeat() {
        const UTC_M = At.getUTCMinutes();
        const UTC_H = At.getUTCHours();
        const M = At.getMinutes();
        const H = At.getHours();
        if(intervalType == 'day') {
            const cron = `${UTC_M} ${UTC_H} */${quantity} * *`;
            const rule = 'cron: ' + cron;
            props.setRepeatRule(rule);
            props.setSummery(`Every ${quantity} days At ${H}:${M}`);

        }
        if(intervalType == 'week') {
            const cron = `${UTC_M} ${UTC_H} * * 0`;
            const rule = 'cron: ' + cron;
            props.setRepeatRule(rule);
            props.setSummery(`Every Week At ${H}:${M}`);
        }
        if(intervalType == 'month') {

            const cron = `${UTC_M} ${UTC_H} 1 * *`;
            const rule = 'cron: ' + cron;
            props.setRepeatRule(rule);
            props.setSummery(`Every Month At ${H}:${M}`);
        }
    }

    function onQuantityChange(event:any) {
        const value = event.target.value;
        console.log(value);
        if(value) {
            setQuantity(parseInt(value));
            reProduceRepeat();
        }
    }
    function onTypeChange(event:any) {
        setIntervalType(event.target.value);
        reProduceRepeat();
    }
    function onDateChange(date:any) {
        setAt(date!);
        reProduceRepeat();
    }
    useEffect(reProduceRepeat);
  return (
    <div className="tab-pane fade show active" style={{display:'flex', flexDirection:'column', gap:'10px'}}>
        <div style={{ display:"flex", gap:"10px", alignItems:"center", }}>
            <span>Every</span>
            {intervalType == 'day' && (
                <input className="form-control" type="number" min={0} name="quantity" value={quantity} onChange={onQuantityChange} />
            )}
            <select className="form-control" name="interval-type" defaultValue={intervalType} onChange={onTypeChange}>
                <option value="day">Day</option>
                <option value="week">Week</option>
                <option value="month">Month</option>
            </select>
        </div>
        <div style={{ display:"flex", gap:"10px", alignItems:"center", }}>
            <span>At</span>

                <DatePicker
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

export default IntervalTab
