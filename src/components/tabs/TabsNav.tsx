"use client";

import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import * as React from "react";

import { Typography } from "@/components/typography";

export type TabsNavProps = {
  labels?: string[];
  maxWidth?: number | string;
};

export function TabsNav({
  labels = ["Account settings", "Billing history", "Notifications"],
  maxWidth = 480,
}: TabsNavProps) {
  const [value, setValue] = React.useState(0);
  return (
    <Box sx={{ width: "100%", maxWidth }}>
      <Tabs value={value} onChange={(_, v) => setValue(v)} aria-label="demo tabs">
        {labels.map((label, index) => (
          <Tab key={label} label={label} id={`tab-${index}`} aria-controls={`tabpanel-${index}`} />
        ))}
      </Tabs>
      <Box sx={{ py: 2 }}>
        <Typography variant="body2" color="text.secondary">
          Labels use sentence case. Selected tab shows the active state; others are inactive.
        </Typography>
      </Box>
    </Box>
  );
}
