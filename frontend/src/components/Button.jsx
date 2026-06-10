import React from "react";
import { useNavigate } from "react-router-dom";
import { Button as MuiButton, Tooltip } from "@mui/material";
import { styled } from "@mui/material/styles";

const StyledButton = styled(MuiButton)(({ theme, size }) => ({
  background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
  color: "white",
  fontWeight: 600,
  fontSize: size === "small" ? "0.875rem" : "1rem",
  padding: size === "small" ? "8px 16px" : "12px 24px",
  borderRadius: size === "small" ? "8px" : "12px",
  textTransform: "none",
  boxShadow: "0 4px 14px 0 rgba(0,118,255,0.39)",
  transition: "all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)",
  position: "relative",
  overflow: "hidden",
  
  "&:hover": {
    background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 100%)`,
    boxShadow: "0 6px 20px 0 rgba(0,118,255,0.49)",
    transform: "translateY(-2px)",
  },
  
  "&:active": {
    transform: "translateY(0)",
    boxShadow: "0 2px 10px 0 rgba(0,118,255,0.3)",
  },
  
  "&::before": {
    content: '""',
    position: "absolute",
    top: "50%",
    left: "50%",
    width: "0",
    height: "0",
    borderRadius: "50%",
    background: "rgba(255, 255, 255, 0.3)",
    transform: "translate(-50%, -50%)",
    transition: "width 0.6s, height 0.6s",
  },
  
  "&:hover::before": {
    width: "300px",
    height: "300px",
  },
}));

// Alternative ghost/outlined variant
const GhostButton = styled(MuiButton)(({ theme, size }) => ({
  border: `2px solid ${theme.palette.primary.main}`,
  color: theme.palette.primary.main,
  fontWeight: 600,
  fontSize: size === "small" ? "0.875rem" : "1rem",
  padding: size === "small" ? "6px 14px" : "10px 22px",
  borderRadius: size === "small" ? "8px" : "12px",
  textTransform: "none",
  transition: "all 0.3s ease",
  background: "transparent",
  
  "&:hover": {
    background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
    color: "white",
    border: `2px solid ${theme.palette.primary.dark}`,
    boxShadow: "0 4px 14px 0 rgba(0,118,255,0.39)",
    transform: "translateY(-2px)",
  },
}));

function Button({ label, to, variant = "contained", size = "medium", icon, tooltip, disabled }) {
  const navigate = useNavigate();

  const handleClick = () => {
    if (!disabled && to) {
      navigate(to);
    }
  };

  const buttonProps = {
    variant: variant === "ghost" ? "outlined" : "contained",
    size,
    onClick: handleClick,
    disabled,
    disableRipple: false,
  };

  const ButtonComponent = variant === "ghost" ? GhostButton : StyledButton;

  const buttonContent = (
    <>
      {icon && <span style={{ marginRight: icon && label ? "8px" : 0 }}>{icon}</span>}
      {label}
    </>
  );

  return (
    tooltip ? (
      <Tooltip title={tooltip} placement="top" arrow>
        <span>
          <ButtonComponent {...buttonProps}>
            {buttonContent}
          </ButtonComponent>
        </span>
      </Tooltip>
    ) : (
      <ButtonComponent {...buttonProps}>
        {buttonContent}
      </ButtonComponent>
    )
  );
}

export default Button;