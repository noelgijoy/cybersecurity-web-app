import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Mock Chart.js components to avoid canvas in jsdom
document.createElement('canvas');
vi.mock('react-chartjs-2', () => ({
  Bar: () => null,
  Line: () => null,
  Pie: () => null,
  defaults: {}
}));

// Minimal canvas context stub (fallback)
Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
  value: vi.fn(() => ({})),
});
