import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the profile name and main sections', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /jide olaniyan/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: /about me/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: /selected projects/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /locket/i })).toHaveAttribute(
    'href',
    'https://atensaiadmin.github.io/locket/'
  );
  expect(screen.getByRole('link', { name: /bauta/i })).toHaveAttribute(
    'href',
    'https://bautaui.pages.dev/'
  );
  expect(screen.getByRole('link', { name: /packet cruise an interactive learning journey/i })).toHaveAttribute(
    'href',
    'https://packetcruise.pages.dev/'
  );
  expect(screen.getByRole('link', { name: /packet cruise studio/i })).toHaveAttribute(
    'href',
    'https://packetcruisestudio.pages.dev/'
  );
});
