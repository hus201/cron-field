import DayOfMonthTab from "./Tabs/DayOfMonthTab";
import DayOfWeekTab from "./Tabs/DayOfWeekTab";
import ExactTab from "./Tabs/ExactTab";
import IntervalTab from "./Tabs/IntervalTab";

import type { CronFieldType } from '../types';

type TabContainerProps = {
    type: CronFieldType;
    setRepeatValue: (value:string)=>void,
    setSummary: (value:string)=>void,
    setStartDate: (value:string)=>void,
    allowDelay: boolean;
};

function TabContainer(props : TabContainerProps) {
  return (
    <div className="tab-content" id="pills-tabContent">
        {props.type == 'interval' &&
          <IntervalTab
            setRepeatRule={props.setRepeatValue}
            setSummary={props.setSummary}
            setStartDate={props.setStartDate}
            allowDelay={props.allowDelay}
          />
        }
        {props.type == 'exact'&&
          <ExactTab
            setRepeatRule={props.setRepeatValue}
            setSummary={props.setSummary}
            setStartDate={props.setStartDate}
            allowDelay={props.allowDelay}
          />
        }
        {props.type == 'dow' &&
          <DayOfWeekTab
            setRepeatRule={props.setRepeatValue}
            setSummary={props.setSummary}
            setStartDate={props.setStartDate}
            allowDelay={props.allowDelay}
          />
        }
        {props.type == 'dom' &&
          <DayOfMonthTab
            setRepeatRule={props.setRepeatValue}
            setSummary={props.setSummary}
            setStartDate={props.setStartDate}
            allowDelay={props.allowDelay}
          />
        }
    </div>
  )
}

export default TabContainer
