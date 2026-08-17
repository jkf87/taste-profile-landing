import { LinkAction } from './LinkAction.jsx';
import { expect, within } from 'storybook/test';

export default { title: 'Components/action/LinkAction', component: LinkAction, tags: ['autodocs'], args: { label: 'Read guide', href: '#guide' } };
export const Default = { play: async ({ canvasElement }) => { const canvas = within(canvasElement); await expect(canvas.getByRole('link', { name: 'Read guide' })).toHaveAttribute('href', '#guide'); } };
