import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the MovieFlex sign in page', () => {
  render(<App />);
  const heading = screen.getByRole('heading', { name: 'MovieFlex' });
  expect(heading).toBeInTheDocument();
});
