import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import { UI_TAXONOMY, UI_TAXONOMY_STATS } from '../../data/uiTaxonomy.js';

export default {
  title: 'Overview/UI Taxonomy',
  parameters: { layout: 'padded' },
};

export const Taxonomy = {
  render: () => (
    <Box>
      <Typography component="h1" variant="h3" gutterBottom>UI Taxonomy</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        An independently authored vocabulary for product UI decisions.
      </Typography>
      <Stack direction="row" spacing={1} sx={{ mb: 4 }}>
        <Chip label={`${UI_TAXONOMY_STATS.groups} groups`} color="primary" />
        <Chip label={`${UI_TAXONOMY_STATS.items} items`} />
      </Stack>
      <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 2 }}>
        {UI_TAXONOMY.map((group) => (
          <Box key={group.id} component="section" sx={{ p: 2, border: '1px solid', borderColor: 'divider' }}>
            <Typography component="h2" variant="h6" gutterBottom>{group.name}</Typography>
            <Stack component="ul" spacing={0.5} sx={{ m: 0, pl: 2.5 }}>
              {group.items.map((item) => (
                <Typography key={item.id} component="li" variant="body2">
                  {item.id} {item.label}
                </Typography>
              ))}
            </Stack>
          </Box>
        ))}
      </Box>
    </Box>
  ),
};
