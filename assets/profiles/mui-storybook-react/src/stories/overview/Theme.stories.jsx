import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

export default {
  title: 'Overview/Theme and Controls',
  component: Button,
  args: {
    children: 'Theme action',
    color: 'primary',
    disabled: false,
    size: 'medium',
    variant: 'contained',
  },
  argTypes: {
    color: { control: 'select', options: ['primary', 'secondary', 'success', 'warning', 'error'] },
    size: { control: 'inline-radio', options: ['small', 'medium', 'large'] },
    variant: { control: 'inline-radio', options: ['contained', 'outlined', 'text'] },
  },
};

export const Playground = {
  render: (args) => (
    <Stack spacing={2} alignItems="flex-start">
      <Typography variant="h4">Custom MUI theme playground</Typography>
      <Button {...args} />
    </Stack>
  ),
};
