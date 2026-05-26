import React from 'react'
type OptionProps = {
    isSelected:boolean;
    value: number | string;
    label: string;
    toggleSelection: (val: any) => void;
}
function CheckBox(props:OptionProps) {
    return <a
      className={`btn ${props.isSelected ? 'btn-danger' : 'btn-outline-danger'}`}
      onClick={() => props.toggleSelection(props.value)}>
      {props.label}
    </a>;
}

export default CheckBox
