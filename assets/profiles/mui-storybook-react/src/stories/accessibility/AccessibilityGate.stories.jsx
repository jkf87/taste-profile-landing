import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';

export default {
  title: 'Accessibility/Gate',
  parameters: {
    a11y: {
      test: 'error',
    },
    layout: 'padded',
  },
};

export const LabeledControls = {
  render: () => (
    <Box component="main" sx={{ maxWidth: 560 }}>
      <Stack spacing={3}>
        <Typography component="h1" variant="h3">
          Accessibility gate
        </Typography>
        <Typography>
          This story is the blocking axe baseline for the optional profile.
        </Typography>
        <TextField label="Workshop name" defaultValue="Taste Profile UI" />
        <FormControlLabel
          control={<Checkbox defaultChecked />}
          label="Include component stories"
        />
        <Button variant="contained">Create workshop</Button>
        <Button component="a" href="#accessibility-notes" variant="text">
          Read accessibility notes
        </Button>
      </Stack>
    </Box>
  ),
};
