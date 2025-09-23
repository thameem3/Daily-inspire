// components/CommonSwitch.tsx
import React from "react";
import Switch from "@mui/material/Switch";

interface CommonSwitchProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  color?: "primary" | "secondary";
  size?: "small" | "medium";
  disabled?: boolean;
}

const CommonSwitch: React.FC<CommonSwitchProps> = ({
  checked,
  onChange,
  color = "primary",
  size = "medium",
  disabled = false,
}) => {
  return (
    <Switch
      checked={checked}
      onChange={(e) => onChange(e.target.checked)}
      color={color}
      size={size}
      disabled={disabled}
    />
  );
};

export default CommonSwitch;
