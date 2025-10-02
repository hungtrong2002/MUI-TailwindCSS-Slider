import React from "react";
import { Tabs, Tab, Box } from "@mui/material";

export default function SliderSwitcherTabs({ tab, setTab }) {
  return (
    <Box sx={{ width: "100%", mb: 2 }}>
      <Tabs value={tab} onChange={(e, v) => setTab(v)} centered>
        <Tab label="TAILWIND SLIDER" />
        <Tab label="MUI SLIDER" />
      </Tabs>
    </Box>
  );
}
