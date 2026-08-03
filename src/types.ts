export type CronFieldType = 'interval' | 'exact' | 'dow' | 'dom';

export type CronFieldValue = {
  repeatValue: string;
  startDate: string;
  summary: string;
};

export type CronFieldProps = {
  types?: CronFieldType[];
  allowDelay?: boolean;
  onChange?: (value: CronFieldValue) => void;
  className?: string;
};

export type TabProps = {
  setSummary: (value: string) => void;
  setRepeatRule: (value: string) => void;
  setStartDate: (value: string) => void;
  allowDelay: boolean;
};
