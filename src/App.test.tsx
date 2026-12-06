import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the profile name and main sections', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /jide mobell/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: /about me/i })).toBeInTheDocument();
});
