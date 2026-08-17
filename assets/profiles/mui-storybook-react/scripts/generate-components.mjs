import { lstat, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const componentRoot = path.join(root, 'src', 'components');

async function statOrNull(target) {
  try {
    return await lstat(target);
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
}

async function ensureSafeDirectory(directory) {
  const relative = path.relative(root, directory);
  if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) {
    throw new Error(`Refusing directory outside the profile root: ${directory}`);
  }

  let current = root;
  for (const segment of relative.split(path.sep)) {
    current = path.join(current, segment);
    const stat = await statOrNull(current);
    if (!stat) {
      await mkdir(current);
    } else if (!stat.isDirectory() || stat.isSymbolicLink()) {
      throw new Error(`Refusing unsafe generated directory: ${current}`);
    }
  }
}

async function writeGeneratedFile(file, contents) {
  await ensureSafeDirectory(path.dirname(file));
  const stat = await statOrNull(file);
  if (stat && (!stat.isFile() || stat.isSymbolicLink())) {
    throw new Error(`Refusing unsafe generated file: ${file}`);
  }
  await writeFile(file, contents);
}

const catalog = {
  action: ['PrimaryAction', 'SecondaryAction', 'IconAction', 'ActionGroup', 'LinkAction'],
  input: ['TextInput', 'SearchInput', 'SelectInput', 'CheckboxField', 'SwitchField', 'RadioField', 'SliderField', 'DateInput', 'TagField', 'FileInput'],
  display: ['Badge', 'StatusChip', 'AvatarLabel', 'StatTile', 'QuoteBlock', 'EmptyState', 'ProgressCard', 'CodeBadge', 'MetricRow', 'KeyValueList'],
  layout: ['PageShell', 'Section', 'StackPanel', 'Cluster', 'SplitLayout', 'SidebarLayout', 'BentoGrid', 'Surface', 'StickyPanel', 'ScrollArea'],
  navigation: ['TopBar', 'SideNav', 'TabNav', 'BreadcrumbNav', 'PaginationBar', 'StepNav'],
  feedback: ['AlertBanner', 'ToastNotice', 'LoadingBlock', 'SkeletonCard', 'ProgressOverlay', 'ConfirmPanel'],
  media: ['AspectMedia', 'ImageCard', 'Figure', 'AvatarGroup', 'VideoFrame'],
};

const sources = {
  PrimaryAction: [`import Button from '@mui/material/Button';`, `export function PrimaryAction({ label = 'Continue', ...props }) { return <Button variant="contained" {...props}>{label}</Button>; }`],
  SecondaryAction: [`import Button from '@mui/material/Button';`, `export function SecondaryAction({ label = 'Learn more', ...props }) { return <Button variant="outlined" {...props}>{label}</Button>; }`],
  IconAction: [`import AddRoundedIcon from '@mui/icons-material/AddRounded';\nimport IconButton from '@mui/material/IconButton';`, `export function IconAction({ label = 'Add item', ...props }) { return <IconButton aria-label={label} {...props}><AddRoundedIcon /></IconButton>; }`],
  ActionGroup: [`import Button from '@mui/material/Button';\nimport Stack from '@mui/material/Stack';`, `export function ActionGroup({ primaryLabel = 'Save', secondaryLabel = 'Cancel', onPrimary, onSecondary, ...props }) { return <Stack direction="row" spacing={1} {...props}><Button variant="contained" onClick={onPrimary}>{primaryLabel}</Button><Button variant="outlined" onClick={onSecondary}>{secondaryLabel}</Button></Stack>; }`],
  LinkAction: [`import Button from '@mui/material/Button';`, `export function LinkAction({ label = 'Read guide', href = '#guide', ...props }) { return <Button component="a" href={href} variant="text" {...props}>{label}</Button>; }`],

  TextInput: [`import TextField from '@mui/material/TextField';`, `export function TextInput({ label = 'Name', ...props }) { return <TextField label={label} {...props} />; }`],
  SearchInput: [`import TextField from '@mui/material/TextField';`, `export function SearchInput({ label = 'Search', ...props }) { return <TextField label={label} type="search" {...props} />; }`],
  SelectInput: [`import MenuItem from '@mui/material/MenuItem';\nimport TextField from '@mui/material/TextField';`, `export function SelectInput({ label = 'Category', options = ['Design', 'Development'], ...props }) { return <TextField select label={label} defaultValue={options[0]} {...props}>{options.map((option) => <MenuItem key={option} value={option}>{option}</MenuItem>)}</TextField>; }`],
  CheckboxField: [`import Checkbox from '@mui/material/Checkbox';\nimport FormControlLabel from '@mui/material/FormControlLabel';`, `export function CheckboxField({ label = 'Include stories', ...props }) { return <FormControlLabel control={<Checkbox {...props} />} label={label} />; }`],
  SwitchField: [`import FormControlLabel from '@mui/material/FormControlLabel';\nimport Switch from '@mui/material/Switch';`, `export function SwitchField({ label = 'Enable preview', ...props }) { return <FormControlLabel control={<Switch {...props} />} label={label} />; }`],
  RadioField: [`import FormControlLabel from '@mui/material/FormControlLabel';\nimport Radio from '@mui/material/Radio';\nimport RadioGroup from '@mui/material/RadioGroup';`, `export function RadioField({ label = 'Density', options = ['Comfortable', 'Compact'], ...props }) { return <RadioGroup aria-label={label} defaultValue={options[0]} {...props}>{options.map((option) => <FormControlLabel key={option} value={option} control={<Radio />} label={option} />)}</RadioGroup>; }`],
  SliderField: [`import Slider from '@mui/material/Slider';`, `export function SliderField({ label = 'Progress', ...props }) { return <Slider aria-label={label} defaultValue={48} valueLabelDisplay="auto" {...props} />; }`],
  DateInput: [`import TextField from '@mui/material/TextField';`, `export function DateInput({ label = 'Date', ...props }) { return <TextField label={label} type="date" defaultValue="2026-09-12" slotProps={{ inputLabel: { shrink: true } }} {...props} />; }`],
  TagField: [`import Autocomplete from '@mui/material/Autocomplete';\nimport TextField from '@mui/material/TextField';`, `export function TagField({ label = 'Tags', options = ['MUI', 'Storybook', 'Vitest'], ...props }) { return <Autocomplete multiple freeSolo options={options} defaultValue={[options[0]]} renderInput={(params) => <TextField {...params} label={label} />} {...props} />; }`],
  FileInput: [`import Button from '@mui/material/Button';`, `export function FileInput({ label = 'Choose file', accept, ...props }) { return <Button component="label" variant="outlined" {...props}>{label}<input hidden type="file" accept={accept} /></Button>; }`],

  Badge: [`import MuiBadge from '@mui/material/Badge';\nimport Box from '@mui/material/Box';`, `export function Badge({ label = 'Notifications', count = 3, ...props }) { return <MuiBadge badgeContent={count} color="primary" {...props}><Box aria-label={label} sx={{ width: 40, height: 40, bgcolor: 'grey.200', borderRadius: 1 }} /></MuiBadge>; }`],
  StatusChip: [`import Chip from '@mui/material/Chip';`, `export function StatusChip({ label = 'Ready', color = 'success', ...props }) { return <Chip label={label} color={color} {...props} />; }`],
  AvatarLabel: [`import Avatar from '@mui/material/Avatar';\nimport Stack from '@mui/material/Stack';\nimport Typography from '@mui/material/Typography';`, `export function AvatarLabel({ label = 'Taste Profile', initials = 'TP', ...props }) { return <Stack direction="row" spacing={1.5} alignItems="center" {...props}><Avatar>{initials}</Avatar><Typography fontWeight={700}>{label}</Typography></Stack>; }`],
  StatTile: [`import Paper from '@mui/material/Paper';\nimport Typography from '@mui/material/Typography';`, `export function StatTile({ label = 'Components', value = '52', ...props }) { return <Paper variant="outlined" sx={{ p: 2 }} {...props}><Typography variant="body2" color="text.secondary">{label}</Typography><Typography variant="h4">{value}</Typography></Paper>; }`],
  QuoteBlock: [`import Paper from '@mui/material/Paper';\nimport Typography from '@mui/material/Typography';`, `export function QuoteBlock({ quote = 'Build from a clear system.', cite = 'Workshop note', ...props }) { return <Paper component="figure" variant="outlined" sx={{ p: 2, m: 0 }} {...props}><Typography component="blockquote" sx={{ m: 0 }}>“{quote}”</Typography><Typography component="figcaption" variant="caption">{cite}</Typography></Paper>; }`],
  EmptyState: [`import Button from '@mui/material/Button';\nimport Paper from '@mui/material/Paper';\nimport Stack from '@mui/material/Stack';\nimport Typography from '@mui/material/Typography';`, `export function EmptyState({ title = 'No components yet', actionLabel = 'Create component', onAction, ...props }) { return <Paper variant="outlined" sx={{ p: 3, textAlign: 'center' }} {...props}><Stack spacing={2} alignItems="center"><Typography variant="h6">{title}</Typography><Button variant="contained" onClick={onAction}>{actionLabel}</Button></Stack></Paper>; }`],
  ProgressCard: [`import LinearProgress from '@mui/material/LinearProgress';\nimport Paper from '@mui/material/Paper';\nimport Typography from '@mui/material/Typography';`, `export function ProgressCard({ label = 'Profile completion', value = 68, ...props }) { return <Paper variant="outlined" sx={{ p: 2 }} {...props}><Typography gutterBottom>{label}: {value}%</Typography><LinearProgress variant="determinate" value={value} /></Paper>; }`],
  CodeBadge: [`import Chip from '@mui/material/Chip';`, `export function CodeBadge({ label = 'pnpm check', ...props }) { return <Chip label={label} variant="outlined" sx={{ fontFamily: 'monospace' }} {...props} />; }`],
  MetricRow: [`import Stack from '@mui/material/Stack';\nimport Typography from '@mui/material/Typography';`, `export function MetricRow({ label = 'Coverage', value = '92%', ...props }) { return <Stack direction="row" justifyContent="space-between" gap={2} {...props}><Typography>{label}</Typography><Typography fontWeight={800}>{value}</Typography></Stack>; }`],
  KeyValueList: [`import Box from '@mui/material/Box';\nimport Typography from '@mui/material/Typography';`, `export function KeyValueList({ items = [['Status', 'Ready'], ['Stories', '57']], ...props }) { return <Box component="dl" sx={{ m: 0 }} {...props}>{items.map(([key, value]) => <Box key={key} sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 2 }}><Typography component="dt" color="text.secondary">{key}</Typography><Typography component="dd" sx={{ m: 0 }}>{value}</Typography></Box>)}</Box>; }`],

  PageShell: [`import Container from '@mui/material/Container';`, `export function PageShell({ children = 'Page content', maxWidth = 'lg', ...props }) { return <Container component="main" maxWidth={maxWidth} {...props}>{children}</Container>; }`],
  Section: [`import Box from '@mui/material/Box';`, `export function Section({ children = 'Section content', ...props }) { return <Box component="section" sx={{ py: 4 }} {...props}>{children}</Box>; }`],
  StackPanel: [`import Paper from '@mui/material/Paper';\nimport Stack from '@mui/material/Stack';`, `export function StackPanel({ children = ['First', 'Second', 'Third'], spacing = 2, ...props }) { return <Paper variant="outlined" sx={{ p: 2 }} {...props}><Stack spacing={spacing}>{children}</Stack></Paper>; }`],
  Cluster: [`import Stack from '@mui/material/Stack';`, `export function Cluster({ children = ['Alpha', 'Beta', 'Gamma'], gap = 1, ...props }) { return <Stack direction="row" useFlexGap flexWrap="wrap" gap={gap} {...props}>{children}</Stack>; }`],
  SplitLayout: [`import Box from '@mui/material/Box';\nimport Paper from '@mui/material/Paper';`, `export function SplitLayout({ primary = 'Primary', secondary = 'Secondary', ...props }) { return <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' }, gap: 2 }} {...props}><Paper sx={{ p: 2 }}>{primary}</Paper><Paper sx={{ p: 2 }}>{secondary}</Paper></Box>; }`],
  SidebarLayout: [`import Box from '@mui/material/Box';\nimport Paper from '@mui/material/Paper';`, `export function SidebarLayout({ sidebar = 'Sidebar', children = 'Main content', ...props }) { return <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(180px, 280px) minmax(0, 1fr)' }, gap: 2 }} {...props}><Paper component="aside" sx={{ p: 2 }}>{sidebar}</Paper><Paper component="section" sx={{ p: 2 }}>{children}</Paper></Box>; }`],
  BentoGrid: [`import Box from '@mui/material/Box';\nimport Paper from '@mui/material/Paper';`, `export function BentoGrid({ items = ['One', 'Two', 'Three', 'Four'], ...props }) { return <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))' }, gap: 2 }} {...props}>{items.map((item, index) => <Paper key={item} sx={{ p: 2, gridColumn: index === 0 ? { sm: 'span 2' } : undefined }}>{item}</Paper>)}</Box>; }`],
  Surface: [`import Paper from '@mui/material/Paper';`, `export function Surface({ children = 'Surface content', outlined = true, ...props }) { return <Paper variant={outlined ? 'outlined' : 'elevation'} sx={{ p: 2 }} {...props}>{children}</Paper>; }`],
  StickyPanel: [`import Paper from '@mui/material/Paper';`, `export function StickyPanel({ children = 'Sticky tools', offset = 16, ...props }) { return <Paper sx={{ position: 'sticky', top: offset, p: 2 }} {...props}>{children}</Paper>; }`],
  ScrollArea: [`import Box from '@mui/material/Box';`, `export function ScrollArea({ children = 'Scrollable content', maxHeight = 160, ...props }) { return <Box tabIndex={0} role="region" aria-label="Scrollable content" sx={{ maxHeight, overflow: 'auto', p: 2, border: '1px solid', borderColor: 'divider' }} {...props}>{children}</Box>; }`],

  TopBar: [`import AppBar from '@mui/material/AppBar';\nimport Button from '@mui/material/Button';\nimport Toolbar from '@mui/material/Toolbar';\nimport Typography from '@mui/material/Typography';`, `export function TopBar({ title = 'Taste Profile', actionLabel = 'Sign in', ...props }) { return <AppBar position="static" color="transparent" elevation={0} {...props}><Toolbar><Typography fontWeight={800} sx={{ flexGrow: 1 }}>{title}</Typography><Button>{actionLabel}</Button></Toolbar></AppBar>; }`],
  SideNav: [`import Button from '@mui/material/Button';\nimport Stack from '@mui/material/Stack';`, `export function SideNav({ label = 'Section navigation', items = ['Overview', 'Components', 'Rules'], active = 0, ...props }) { return <Stack component="nav" aria-label={label} spacing={0.5} {...props}>{items.map((item, index) => <Button key={item} variant={index === active ? 'contained' : 'text'}>{item}</Button>)}</Stack>; }`],
  TabNav: [`import Tab from '@mui/material/Tab';\nimport Tabs from '@mui/material/Tabs';`, `export function TabNav({ label = 'View selection', items = ['Preview', 'Code'], value = 0, onChange, ...props }) { return <Tabs aria-label={label} value={value} onChange={onChange} {...props}>{items.map((item) => <Tab key={item} label={item} />)}</Tabs>; }`],
  BreadcrumbNav: [`import Breadcrumbs from '@mui/material/Breadcrumbs';\nimport Link from '@mui/material/Link';\nimport Typography from '@mui/material/Typography';`, `export function BreadcrumbNav({ items = [['Home', '#home'], ['Workshop', '#workshop']], current = 'Components', ...props }) { return <Breadcrumbs aria-label="Breadcrumb" {...props}>{items.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}<Typography aria-current="page">{current}</Typography></Breadcrumbs>; }`],
  PaginationBar: [`import Pagination from '@mui/material/Pagination';`, `export function PaginationBar({ label = 'Result pages', count = 5, ...props }) { return <Pagination aria-label={label} count={count} {...props} />; }`],
  StepNav: [`import Step from '@mui/material/Step';\nimport StepLabel from '@mui/material/StepLabel';\nimport Stepper from '@mui/material/Stepper';`, `export function StepNav({ steps = ['Choose', 'Build', 'Verify'], activeStep = 1, ...props }) { return <Stepper activeStep={activeStep} {...props}>{steps.map((step) => <Step key={step}><StepLabel>{step}</StepLabel></Step>)}</Stepper>; }`],

  AlertBanner: [`import Alert from '@mui/material/Alert';`, `export function AlertBanner({ label = 'Profile verified', severity = 'info', ...props }) { return <Alert severity={severity} {...props}>{label}</Alert>; }`],
  ToastNotice: [`import Alert from '@mui/material/Alert';\nimport Snackbar from '@mui/material/Snackbar';`, `export function ToastNotice({ label = 'Saved', open = true, onClose, ...props }) { return <Snackbar open={open} onClose={onClose} {...props}><Alert severity="success" onClose={onClose}>{label}</Alert></Snackbar>; }`],
  LoadingBlock: [`import CircularProgress from '@mui/material/CircularProgress';\nimport Stack from '@mui/material/Stack';\nimport Typography from '@mui/material/Typography';`, `export function LoadingBlock({ label = 'Loading profile', ...props }) { return <Stack direction="row" spacing={1.5} alignItems="center" {...props}><CircularProgress size={24} aria-hidden="true" /><Typography role="status">{label}</Typography></Stack>; }`],
  SkeletonCard: [`import Skeleton from '@mui/material/Skeleton';\nimport Stack from '@mui/material/Stack';`, `export function SkeletonCard({ width = 320, ...props }) { return <Stack aria-label="Loading card" spacing={1} width={width} {...props}><Skeleton variant="rounded" height={160} /><Skeleton width="70%" /><Skeleton width="45%" /></Stack>; }`],
  ProgressOverlay: [`import Backdrop from '@mui/material/Backdrop';\nimport CircularProgress from '@mui/material/CircularProgress';`, `export function ProgressOverlay({ label = 'Working', open = true, ...props }) { return <Backdrop open={open} aria-label={label} sx={{ color: 'common.white', position: 'absolute' }} {...props}><CircularProgress color="inherit" /></Backdrop>; }`],
  ConfirmPanel: [`import Button from '@mui/material/Button';\nimport Dialog from '@mui/material/Dialog';\nimport DialogActions from '@mui/material/DialogActions';\nimport DialogContent from '@mui/material/DialogContent';\nimport DialogTitle from '@mui/material/DialogTitle';`, `export function ConfirmPanel({ title = 'Create workshop?', open = true, onCancel, onConfirm, ...props }) { return <Dialog open={open} onClose={onCancel} {...props}><DialogTitle>{title}</DialogTitle><DialogContent>This will generate the selected assets.</DialogContent><DialogActions><Button onClick={onCancel}>Cancel</Button><Button variant="contained" onClick={onConfirm}>Confirm</Button></DialogActions></Dialog>; }`],

  AspectMedia: [`import Box from '@mui/material/Box';\nimport Typography from '@mui/material/Typography';`, `export function AspectMedia({ label = 'Media preview', ratio = '16 / 9', ...props }) { return <Box role="img" aria-label={label} sx={{ aspectRatio: ratio, display: 'grid', placeItems: 'center', bgcolor: 'primary.main', color: 'primary.contrastText', borderRadius: 2 }} {...props}><Typography>{label}</Typography></Box>; }`],
  ImageCard: [`import Box from '@mui/material/Box';\nimport Paper from '@mui/material/Paper';\nimport Typography from '@mui/material/Typography';`, `export function ImageCard({ title = 'Design direction', description = 'A local placeholder keeps the story deterministic.', ...props }) { return <Paper component="article" variant="outlined" sx={{ overflow: 'hidden' }} {...props}><Box role="img" aria-label={\`${'${title}'} placeholder\`} sx={{ aspectRatio: '4 / 3', bgcolor: 'secondary.main' }} /><Box sx={{ p: 2 }}><Typography variant="h6">{title}</Typography><Typography variant="body2" color="text.secondary">{description}</Typography></Box></Paper>; }`],
  Figure: [`import Box from '@mui/material/Box';\nimport Typography from '@mui/material/Typography';`, `export function Figure({ label = 'System diagram', caption = 'Generated locally', ...props }) { return <Box component="figure" sx={{ m: 0 }} {...props}><Box role="img" aria-label={label} sx={{ aspectRatio: '3 / 2', bgcolor: 'grey.200', borderRadius: 2 }} /><Typography component="figcaption" variant="caption">{caption}</Typography></Box>; }`],
  AvatarGroup: [`import Avatar from '@mui/material/Avatar';\nimport MuiAvatarGroup from '@mui/material/AvatarGroup';`, `export function AvatarGroup({ names = ['Ada Lovelace', 'Grace Hopper', 'Alan Turing'], max = 4, ...props }) { return <MuiAvatarGroup max={max} {...props}>{names.map((name) => <Avatar key={name} alt={name}>{name.split(' ').map((part) => part[0]).join('')}</Avatar>)}</MuiAvatarGroup>; }`],
  VideoFrame: [`import Box from '@mui/material/Box';\nimport Typography from '@mui/material/Typography';`, `export function VideoFrame({ label = 'Video preview', src, poster, videoProps = {}, ...props }) { const { style: videoStyle, ...mediaProps } = videoProps; return <Box sx={{ position: 'relative', aspectRatio: '16 / 9', bgcolor: 'grey.900', color: 'common.white', display: 'grid', placeItems: 'center', borderRadius: 2, overflow: 'hidden' }} {...props}><video controls aria-label={label} src={src} poster={poster} {...mediaProps} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', ...videoStyle }} />{!src && <Typography>{label}</Typography>}</Box>; }`],
};

const argsByName = {
  PrimaryAction: { label: 'Continue' }, SecondaryAction: { label: 'Learn more' }, IconAction: { label: 'Add item' },
  ActionGroup: { primaryLabel: 'Save', secondaryLabel: 'Cancel' }, LinkAction: { label: 'Read guide', href: '#guide' },
  TextInput: { label: 'Name', defaultValue: 'Taste Profile' }, SearchInput: { label: 'Search' }, SelectInput: { label: 'Category' }, CheckboxField: { label: 'Include stories' }, SwitchField: { label: 'Enable preview' }, RadioField: { label: 'Density' }, SliderField: { label: 'Progress' }, DateInput: { label: 'Date' }, TagField: { label: 'Tags' }, FileInput: { label: 'Choose file' },
  StatusChip: { label: 'Ready' }, AvatarLabel: { label: 'Taste Profile' }, StatTile: { label: 'Components', value: '52' }, ProgressCard: { label: 'Profile completion', value: 68 }, CodeBadge: { label: 'pnpm check' }, MetricRow: { label: 'Coverage', value: '92%' },
  TopBar: { title: 'Taste Profile', actionLabel: 'Sign in' }, SideNav: { label: 'Section navigation' }, TabNav: { label: 'View selection' }, PaginationBar: { label: 'Result pages', count: 5 },
  AlertBanner: { label: 'Profile verified' }, ToastNotice: { label: 'Saved' }, LoadingBlock: { label: 'Loading profile' }, ProgressOverlay: { label: 'Working' }, ConfirmPanel: { title: 'Create workshop?' },
  AspectMedia: { label: 'Media preview' }, ImageCard: { title: 'Design direction' }, Figure: { label: 'System diagram' }, VideoFrame: { label: 'Video preview' },
};

const interactiveStories = {
  PrimaryAction: `import { expect, fn, userEvent, within } from 'storybook/test';\n\nexport default { title: 'Components/action/PrimaryAction', component: PrimaryAction, tags: ['autodocs'], args: { label: 'Continue', onClick: fn() } };\nexport const Default = { play: async ({ canvasElement, args }) => { const canvas = within(canvasElement); await userEvent.click(canvas.getByRole('button', { name: 'Continue' })); await expect(args.onClick).toHaveBeenCalledOnce(); } };\n`,
  CheckboxField: `import { expect, userEvent, within } from 'storybook/test';\n\nexport default { title: 'Components/input/CheckboxField', component: CheckboxField, tags: ['autodocs'], args: { label: 'Include stories' } };\nexport const Default = { play: async ({ canvasElement }) => { const canvas = within(canvasElement); const checkbox = canvas.getByRole('checkbox', { name: 'Include stories' }); await userEvent.click(checkbox); await expect(checkbox).toBeChecked(); } };\n`,
  LinkAction: `import { expect, within } from 'storybook/test';\n\nexport default { title: 'Components/action/LinkAction', component: LinkAction, tags: ['autodocs'], args: { label: 'Read guide', href: '#guide' } };\nexport const Default = { play: async ({ canvasElement }) => { const canvas = within(canvasElement); await expect(canvas.getByRole('link', { name: 'Read guide' })).toHaveAttribute('href', '#guide'); } };\n`,
  PaginationBar: `import { expect, fn, userEvent, within } from 'storybook/test';\n\nexport default { title: 'Components/navigation/PaginationBar', component: PaginationBar, tags: ['autodocs'], args: { label: 'Result pages', count: 5, onChange: fn() } };\nexport const Default = { play: async ({ canvasElement, args }) => { const canvas = within(canvasElement); await userEvent.click(canvas.getByRole('button', { name: 'Go to page 2' })); await expect(args.onChange).toHaveBeenCalled(); } };\n`,
  VideoFrame: `import { expect, within } from 'storybook/test';\n\nexport default { title: 'Components/media/VideoFrame', component: VideoFrame, tags: ['autodocs'], args: { label: 'Workshop preview', src: 'data:video/mp4;base64,AAAA', videoProps: { preload: 'none' } } };\nexport const Default = { play: async ({ canvasElement }) => { const canvas = within(canvasElement); const video = canvas.getByLabelText('Workshop preview'); await expect(video).toHaveAttribute('src', 'data:video/mp4;base64,AAAA'); await expect(video).toHaveAttribute('preload', 'none'); } };\n`,
};

const titleCase = (name) => name.replace(/([a-z])([A-Z])/g, '$1 $2');

for (const [category, names] of Object.entries(catalog)) {
  const directory = path.join(componentRoot, category);
  await ensureSafeDirectory(directory);
  for (const name of names) {
    const [imports, body] = sources[name];
    await writeGeneratedFile(path.join(directory, `${name}.jsx`), `${imports}\n\n${body}\n`);
    const story = interactiveStories[name] ?? (
      `import { ${name} } from './${name}.jsx';\n\n`
      + `export default { title: 'Components/${category}/${name}', component: ${name}, tags: ['autodocs'], args: ${JSON.stringify(argsByName[name] ?? { label: `${titleCase(name)} preview` })} };\n`
      + `export const Default = {};\n`
    );
    const storyWithComponent = interactiveStories[name]
      ? `import { ${name} } from './${name}.jsx';\n${story}`
      : story;
    await writeGeneratedFile(path.join(directory, `${name}.stories.jsx`), storyWithComponent);
  }
}

const count = Object.values(catalog).reduce((total, names) => total + names.length, 0);
const components = Object.entries(catalog).flatMap(([category, names]) => names.map((name) => ({
  name,
  category,
  path: `src/components/${category}/${name}.jsx`,
  story: `src/components/${category}/${name}.stories.jsx`,
})));
await writeGeneratedFile(
  path.join(root, 'src', 'generated', 'componentManifest.json'),
  `${JSON.stringify({ components }, null, 2)}\n`,
);
console.log(`Generated ${count} independent MUI components and stories.`);
