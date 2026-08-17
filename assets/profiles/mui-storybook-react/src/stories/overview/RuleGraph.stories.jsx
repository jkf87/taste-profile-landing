import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

import graph from '../../generated/ruleGraph.json';

export default {
  title: 'Overview/Rule Graph',
  parameters: { layout: 'padded' },
};

export const Relationships = {
  render: () => (
    <Box>
      <Typography variant="h3" gutterBottom>Generated Rule Relationships</Typography>
      <Typography color="text.secondary" sx={{ mb: 4 }}>
        Workflow and rule nodes are regenerated from .agents by pnpm run sync.
      </Typography>
      <Stack spacing={2}>
        {graph.workflows.map((workflow) => (
          <Box key={workflow.id} sx={{ p: 2, border: '1px solid', borderColor: 'divider' }}>
            <Chip label={workflow.name} color="primary" />
            <Stack direction="row" useFlexGap flexWrap="wrap" spacing={1} alignItems="center" sx={{ mt: 2 }}>
              <ArrowForwardRoundedIcon color="action" />
              {graph.edges.filter((edge) => edge.from === workflow.id).map((edge) => {
                const rule = graph.rules.find((item) => item.id === edge.to);
                return <Chip key={`${edge.from}-${edge.to}`} label={rule?.name ?? edge.to} variant="outlined" />;
              })}
            </Stack>
          </Box>
        ))}
      </Stack>
    </Box>
  ),
};
