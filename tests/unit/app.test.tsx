import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '@/App';

describe('FAAGO GADGETS storefront', () => {
  it('renders brand identity, all 7 brands, real phone number, and products', () => {
    render(<App />);
    expect(screen.getAllByText(/FAAGO/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/\+234 808 594 7887/).length).toBeGreaterThan(0);
    for (const brand of ['Apple', 'Samsung', 'Xiaomi', 'Google', 'Huawei', 'Infinix', 'Tecno']) {
      expect(screen.getAllByText(new RegExp(brand, 'i')).length).toBeGreaterThan(0);
    }
    expect(screen.getAllByText('iPhone Duo (Foldable)').length).toBeGreaterThan(0);
  });

  it('filters catalog when clicking a brand button', async () => {
    const user = userEvent.setup();
    render(<App />);
    const samsungBtn = screen.getByRole('button', { name: 'SAMSUNG' });
    await user.click(samsungBtn);
    expect(screen.getAllByText('Galaxy S25 Ultra').length).toBeGreaterThan(0);
    expect(
      screen.queryByRole('heading', { name: 'iPhone Duo (Foldable)' }),
    ).not.toBeInTheDocument();
  });

  it('adds an item to Inquiry Bag and updates header count', async () => {
    const user = userEvent.setup();
    render(<App />);
    const addBtn = screen.getByRole('button', {
      name: /Add iPhone Duo \(Foldable\) to inquiry bag/i,
    });
    await user.click(addBtn);
    expect(
      screen.getByRole('button', { name: /Open inquiry bag \(1 item\)/i }),
    ).toBeInTheDocument();
  });
});
