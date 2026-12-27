import { describe, it, expect } from 'vitest';

import { flushPromises, mount } from '@vue/test-utils';
import Content from '../HomeContent.vue';

describe('Content', () => {
  it('renders the DevExtreme DataGrid with employees', async () => {
    const wrapper = mount(Content);
    await flushPromises();
    expect(wrapper.find('.dx-widget').exists()).toBe(true);
    await expect.poll(() => wrapper.text()).toContain('Heart');
  });
});
