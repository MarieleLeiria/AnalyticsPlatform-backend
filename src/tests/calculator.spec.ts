import assert from 'node:assert';
import { Calculator } from '../calculator.js';
import { describe, it } from 'mocha';

describe('Calculator', () => {
  it('deve somar dois números', () => {
    const calculator = new Calculator();

    const result = calculator.sum(2, 3);

    assert.strictEqual(result, 5);
  });
})