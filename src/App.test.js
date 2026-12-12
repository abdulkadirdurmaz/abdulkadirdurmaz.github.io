import { render, screen } from '@testing-library/react';
import App from './App';

// three.js / WebGL gerektirmeden ana sayfanın render edilebildiğini doğrula
jest.mock('./components/GalaxyScene', () => () => null);

test('ana sayfa hatasız render olur', () => {
  render(<App />);

  expect(
    screen.getByRole('heading', {
      level: 1,
      name: /engineer who sets his goals high/i,
    })
  ).toBeInTheDocument();
});
