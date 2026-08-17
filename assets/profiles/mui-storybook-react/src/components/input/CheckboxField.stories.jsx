import { CheckboxField } from './CheckboxField.jsx';
import { expect, userEvent, within } from 'storybook/test';

export default { title: 'Components/input/CheckboxField', component: CheckboxField, tags: ['autodocs'], args: { label: 'Include stories' } };
export const Default = { play: async ({ canvasElement }) => { const canvas = within(canvasElement); const checkbox = canvas.getByRole('checkbox', { name: 'Include stories' }); await userEvent.click(checkbox); await expect(checkbox).toBeChecked(); } };
