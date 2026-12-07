// Set VITE_KNOWLEDGE_API_TOKEN in an untracked .env.local file. There is no default:
// when it is unset the token is null and the Knowledge API feature stays disabled.
export const KNOWLEDGE_API_TOKEN = import.meta.env?.VITE_KNOWLEDGE_API_TOKEN || null;
