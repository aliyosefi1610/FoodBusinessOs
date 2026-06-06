import type { Meta, StoryObj } from '@storybook/angular';
import { FbButtonComponent } from '../lib/components/button';

const meta: Meta<FbButtonComponent> = {
  title: 'Shared UI/Button',
  component: FbButtonComponent,
  args: {
    label: 'Save',
    icon: 'pi pi-check',
  },
};

export default meta;

export const Primary: StoryObj<FbButtonComponent> = {};

