'use client';
import {
  DesktopTimePicker,
  LocalizationProvider,
  renderDigitalClockTimeView,
} from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';

export default function Page() {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DesktopTimePicker
        label="Time"
        views={['hours']}
        viewRenderers={{ hours: renderDigitalClockTimeView }}
        closeOnSelect
      />
    </LocalizationProvider>
  );
}
