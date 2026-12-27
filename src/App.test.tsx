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
  expect(screen.getByRole('link', { name: /packet cruise studio/i })).toHaveAttribute(
    'href',
    'https://packetcruise.com'
  );
  expect(screen.getByRole('link', { name: /lemma/i })).toHaveAttribute(
    'href',
    'https://lemma.atensai.com'
  );
  expect(screen.getByRole('link', { name: /writing/i })).toHaveAttribute(
    'href',
    'https://dev.to/jidemobell'
  );
});
