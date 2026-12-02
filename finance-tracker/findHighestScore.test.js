import { describe, expect, it } from 'vitest';
import { findHighestScore } from './app.js';

describe('Check with Vitest', () => {
  it('Get the highest number from array of nums', () => {
    expect(findHighestScore([10, 122, 1000])).toBe(1000);
  });
  it('Get the highest out of negatives', () => {
    expect(findHighestScore([-22, -122, -1000])).toBe(-22);
  })

  it('Handles a single negative number', () => {
    expect(findHighestScore([-5])).toBe(-5);
  });

  it('Handles a single positive number', () => {
    expect(findHighestScore([42])).toBe(42);
  });

  it('Handles a mix of positive and negative numbers', () => {
    expect(findHighestScore([-10, 5, -3, 0, 2])).toBe(5);
  });

  it('Finds the highest when it is the first element', () => {
    expect(findHighestScore([100, 20, 30])).toBe(100);
  });

  it('Finds the highest when it is the last element', () => {
    expect(findHighestScore([20, 30, 100])).toBe(100);
  });

  it('Handles duplicate highest values', () => {
    expect(findHighestScore([7, 50, 50, 3])).toBe(50);
  });

  it('Handles all identical values', () => {
    expect(findHighestScore([4, 4, 4])).toBe(4);
  });

  it('Handles zeros', () => {
    expect(findHighestScore([0, 0, 0])).toBe(0);
  });

  it('Handles decimals', () => {
    expect(findHighestScore([1.5, 2.75, 2.7])).toBe(2.75);
  });

  it('Does not mutate the input array', () => {
    const scores = [3, 1, 2];
    findHighestScore(scores);
    expect(scores).toEqual([3, 1, 2]);
  });

  // Design decision: documents current behavior for empty input
  it('Returns 0 for an empty array', () => {
    expect(findHighestScore([])).toBe(0);
  });
});