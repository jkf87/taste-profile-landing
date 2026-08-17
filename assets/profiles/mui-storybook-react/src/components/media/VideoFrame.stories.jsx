import { VideoFrame } from './VideoFrame.jsx';
import { expect, within } from 'storybook/test';

export default { title: 'Components/media/VideoFrame', component: VideoFrame, tags: ['autodocs'], args: { label: 'Workshop preview', src: 'data:video/mp4;base64,AAAA', videoProps: { preload: 'none' } } };
export const Default = { play: async ({ canvasElement }) => { const canvas = within(canvasElement); const video = canvas.getByLabelText('Workshop preview'); await expect(video).toHaveAttribute('src', 'data:video/mp4;base64,AAAA'); await expect(video).toHaveAttribute('preload', 'none'); } };
