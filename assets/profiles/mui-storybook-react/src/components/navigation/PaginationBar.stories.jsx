import { PaginationBar } from './PaginationBar.jsx';
import { expect, fn, userEvent, within } from 'storybook/test';

export default { title: 'Components/navigation/PaginationBar', component: PaginationBar, tags: ['autodocs'], args: { label: 'Result pages', count: 5, onChange: fn() } };
export const Default = { play: async ({ canvasElement, args }) => { const canvas = within(canvasElement); await userEvent.click(canvas.getByRole('button', { name: 'Go to page 2' })); await expect(args.onChange).toHaveBeenCalled(); } };
