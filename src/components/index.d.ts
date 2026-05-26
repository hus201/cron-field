type CronFieldOptions = {
  types?:string[];
  allowDelay?: boolean;
};
type TabProps = {
  setSummery: (value:string)=>void;
  setRepeatRule: (value:string)=>void;
  setStartDate: (value:string)=>void;
  allowDelay : boolean;
}
