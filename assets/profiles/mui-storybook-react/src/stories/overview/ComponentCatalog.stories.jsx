import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';

import catalog from '../../generated/componentCatalog.json';

export default {
  title: 'Overview/Component Catalog',
  parameters: { layout: 'padded' },
};

export const Catalog = {
  render: () => (
    <Box>
      <Typography variant="h3" gutterBottom>Component Catalog</Typography>
      <Typography color="text.secondary" sx={{ mb: 3 }}>
        Generated from source and colocated stories by pnpm run sync.
      </Typography>
      <Chip label={`${catalog.components.length} reusable sources`} color="primary" sx={{ mr: 1 }} />
      <Chip label={`${catalog.stories.length} stories`} variant="outlined" />
      <Table size="small" sx={{ mt: 3 }}>
        <TableHead>
          <TableRow><TableCell>Component</TableCell><TableCell>Category</TableCell><TableCell>Story</TableCell></TableRow>
        </TableHead>
        <TableBody>
          {catalog.components.map((item) => (
            <TableRow key={item.path}>
              <TableCell component="th" scope="row">{item.name}</TableCell>
              <TableCell>{item.category}</TableCell>
              <TableCell>{item.story ? 'Synced' : 'Source only'}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Box>
  ),
};
