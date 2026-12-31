import React from "react";
import Fab from "@mui/material/Fab";

interface FloatbuttonProps {
  name: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  id?: string;
}

const Floatbutton = ({ name, id, onClick }: FloatbuttonProps) => {
  return (
    <Fab id={id} onClick={onClick} variant="extended">
      {name}
    </Fab>
  );
};

export default Floatbutton;
