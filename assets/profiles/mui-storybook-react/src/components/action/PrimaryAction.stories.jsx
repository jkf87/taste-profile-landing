import { PrimaryAction } from './PrimaryAction.jsx';
import { expect, fn, userEvent, within } from 'storybook/test';

export default { title: 'Components/action/PrimaryAction', component: PrimaryAction, tags: ['autodocs'], args: { label: 'Continue', onClick: fn() } };
export const Default = { play: async ({ canvasElement, args }) => { const canvas = within(canvasElement); await userEvent.click(canvas.getByRole('button', { name: 'Continue' })); await expect(args.onClick).toHaveBeenCalledOnce(); } };
