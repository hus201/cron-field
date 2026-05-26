import { useEffect, useState } from 'react'
import ReactDatePicker from 'react-datepicker'
type DelayConfigProps = {
    setStartDate: (value:string) => void;

}
function DelayConfig(props:DelayConfigProps) {
    const [date, setDate] = useState(new Date());
    const [delayed, setDelayed] = useState(false);
    function reProduceStartDate() {
      if(delayed) {
        props.setStartDate(date.toUTCString());
      } else {
        props.setStartDate('');
      }
    }
    function onDateChange(newDate:Date) {
        setDate(newDate);
    }
    useEffect(reProduceStartDate,[delayed,date]);
  return (
    <div style={{ display:"flex", gap:"10px", alignItems:"center" }}>
            <span style={{textWrap:'nowrap'}}>Delayed Schedule</span>
            <input type="checkbox"
              checked={delayed}
              onClick={() => setDelayed(!delayed)}
            />
            <ReactDatePicker
                    className="form-control"
                    minDate={new Date()}
                    selected={date}
                    onChange={onDateChange}
                    disabled={!delayed}
                />
          </div>
  )
}

export default DelayConfig
