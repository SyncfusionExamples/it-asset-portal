import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import KnowledgeSidePanel from '../src/knowledge/KnowledgeSidePanel.jsx';
import { sampleArticle } from '../src/knowledge/fixtures.js';

afterEach(cleanup);
const body = () => screen.getByTestId('article-body');

describe('KnowledgeSidePanel sanitizing', () => {
  it('removes script, event handlers and javascript: URLs', () => {
    const html =
      '<p onmouseover="this.style.color=\'red\'">x</p><script>window.__x=1</script><a href="javascript:void(0)">bad</a><img src="x" onerror="void 0">';
    render(<KnowledgeSidePanel article={{ id: '1', title: 't', html }} />);
    expect(body().querySelector('script')).toBeNull();
    expect(body().innerHTML).not.toMatch(/onmouseover|onerror/i);
    expect(body().innerHTML).not.toMatch(/javascript:/i);
  });

  it('strips the inline handler of the sample article', () => {
    render(<KnowledgeSidePanel article={sampleArticle} />);
    expect(body().innerHTML).not.toMatch(/onmouseover/i);
  });

  it('keeps safe formatting', () => {
    const html =
      '<h2>H</h2><p>a <b>b</b> <i>i</i> <code>c</code></p><ul><li>one</li></ul><a href="https://example.com/x">l</a>';
    render(<KnowledgeSidePanel article={{ id: '2', title: 't', html }} />);
    expect(body().innerHTML).toBe(html);
  });
});
