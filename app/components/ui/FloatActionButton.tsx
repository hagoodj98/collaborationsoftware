import React from "react";
import Fab from "@mui/material/Fab";

interface FloatbuttonProps {
  name: string;
}

const Floatbutton = ({ name }: FloatbuttonProps) => {
  return <Fab variant="extended">{name}</Fab>;
};

export default Floatbutton;
