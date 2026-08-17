import Tab from '@mui/material/Tab';
import Tabs from '@mui/material/Tabs';

export function TabNav({ label = 'View selection', items = ['Preview', 'Code'], value = 0, onChange, ...props }) { return <Tabs aria-label={label} value={value} onChange={onChange} {...props}>{items.map((item) => <Tab key={item} label={item} />)}</Tabs>; }
