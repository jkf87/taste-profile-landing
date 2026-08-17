import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import ScienceRoundedIcon from '@mui/icons-material/ScienceRounded';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ThemeProvider } from '@mui/material/styles';

import componentCatalog from './generated/componentCatalog.json';
import profileStats from './generated/profileStats.json';
import theme from './styles/themes/default.js';

const features = [
  [AutoAwesomeRoundedIcon, `${componentCatalog.components.length} reusable source components`],
  [MenuBookRoundedIcon, `${componentCatalog.stories.length} Storybook stories with Controls`],
  [ScienceRoundedIcon, 'Accessibility checks and Vitest story runner'],
  [CheckCircleRoundedIcon, `${profileStats.taxonomyItems} taxonomy items with generated catalogs`],
];

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box component="main" sx={{ minHeight: '100svh', py: { xs: 6, md: 10 } }}>
        <Container maxWidth="lg">
          <Stack spacing={5}>
            <Stack spacing={2} maxWidth={760}>
              <Chip label="MUI + Storybook optional profile" color="primary" sx={{ alignSelf: 'flex-start' }} />
              <Typography component="h1" variant="h1">
                Taste Profile UI Workshop
              </Typography>
              <Typography variant="h5" color="text.secondary" sx={{ lineHeight: 1.55 }}>
                React, MUI theme tokens, reusable components, Storybook, accessibility, Vitest,
                taxonomy, and workflow synchronization are ready to extend.
              </Typography>
            </Stack>

            <Box
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
                borderTop: '1px solid',
                borderLeft: '1px solid',
                borderColor: 'divider',
              }}
            >
              {features.map(([Icon, label]) => (
                <Stack
                  key={label}
                  direction="row"
                  spacing={2}
                  alignItems="center"
                  sx={{ p: 3, borderRight: '1px solid', borderBottom: '1px solid', borderColor: 'divider' }}
                >
                  <Icon color="primary" />
                  <Typography fontWeight={700}>{label}</Typography>
                </Stack>
              ))}
            </Box>

            <Divider />

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button variant="contained" href="http://localhost:6006" target="_blank" rel="noopener">
                Open Storybook
              </Button>
              <Button variant="outlined" href="https://mui.com/material-ui/" target="_blank" rel="noopener">
                MUI documentation
              </Button>
            </Stack>

            <Typography component="pre" sx={{ p: 3, bgcolor: 'grey.900', color: 'common.white', overflowX: 'auto' }}>
              pnpm run sync{`\n`}pnpm test{`\n`}pnpm build{`\n`}pnpm storybook
            </Typography>
          </Stack>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
