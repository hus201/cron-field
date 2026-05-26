/* eslint-disable @typescript-eslint/no-explicit-any */

import { useEffect, useState } from "react";
import ReactDatePicker from "react-datepicker";

function ExactTab(props : TabProps) {
  const [At, setAt] = useState(new Date());
  function reProduceRepeat() {
    const rule = `exact:${At.toUTCString()}`;
    props.setRepeatRule(rule);
    props.setSummery(`Exactly At ${At.toLocaleString()}`);
  }
  function onDateChange(date:any) {
    setAt(date!);
    reProduceRepeat();
}
useEffect(reProduceRepeat);
  return (
    <div className="tab-pane fade show active">
      <ReactDatePicker
                    className="form-control"
                    selected={At}
                    minDate={new Date()}
                    onChange={onDateChange}
                    showTimeSelect
                />
    </div>
  );
}

export default ExactTab
