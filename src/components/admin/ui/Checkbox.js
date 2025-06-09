// CustomCheckbox.js
import React from 'react';
import { Label, Input } from 'reactstrap';
import './Checkbox.css';

const CustomCheckbox = ({ label, checked, onChange }) => {
  return (
    <div className="custom-checkbox-wrapper">
      <Label className="custom-checkbox-label">
        <Input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          className="custom-checkbox-input"
        />
        <span className="custom-checkmark"></span>
        {label}
      </Label>
    </div>
  );
};

export default CustomCheckbox;
