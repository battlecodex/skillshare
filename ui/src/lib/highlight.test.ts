import { describe, expect, it } from 'vitest';
import { isProse } from './highlight';

describe('isProse', () => {
  it.each([
    'md',
    'SKILL.md',
    'notes.txt',
    'rules/style.mdc',
    '~/.claude/LICENSE',
    '~/.goosehints',
    '',
  ])('takes %j as text', (name) => {
    expect(isProse(name, 'سلام')).toBe(true);
  });

  it.each(['json', 'config.yaml', 'main.go', 'C:\\v1.2\\Makefile'])('takes %j as code', (name) => {
    expect(isProse(name, 'سلام')).toBe(false);
  });

  it('takes a script without an extension as code', () => {
    expect(isProse('deploy', '#!/usr/bin/env ruby\n# سلام')).toBe(false);
  });
});
