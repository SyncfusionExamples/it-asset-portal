import DOMPurify from 'dompurify';
import truncate from 'lodash/truncate';
import { KNOWLEDGE_API_TOKEN } from '../config';

export default function KnowledgeSidePanel({ article }) {
  if (!article) return null;
  return (
    <aside aria-label="Knowledge article" data-auth={KNOWLEDGE_API_TOKEN ? 'set' : 'unset'}>
      <h2>{truncate(article.title, { length: 60 })}</h2>
      <div data-testid="article-body" dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(article.html) }} />
    </aside>
  );
}
