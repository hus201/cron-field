import { PropsWithChildren } from 'react'
import TabLink from './TabLink';

import type { CronFieldType } from '../types';

type TabListProps = {
    active: CronFieldType;
    types: CronFieldType[];
    setType: (tab: CronFieldType) => void;
}
function TabList(props: PropsWithChildren<TabListProps>) {

  return (
    <ul className="nav nav-pills mb-3 nav-fill" role="tablist">
      {props.types.includes('interval') && (
        <TabLink identifier='interval'  Label='Interval' isActive={props.active == 'interval'}  setType={props.setType}/>
      )}
      {props.types.includes('exact') && (
        <TabLink identifier='exact'  Label='Specific Date' isActive={props.active == 'exact'}  setType={props.setType}/>
      )}
      {props.types.includes('dow') && (
        <TabLink identifier='dow'  Label='Day Of Week' isActive={props.active == 'dow'}  setType={props.setType}/>
      )}
      {props.types.includes('dom') && (
        <TabLink identifier='dom'  Label='Day Of Month' isActive={props.active == 'dom'}  setType={props.setType}/>
      )}
    </ul>
  )
}

export default TabList
