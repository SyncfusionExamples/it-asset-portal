export function buildSigningLink(baseUrl, request, signer) {
  if (!baseUrl) throw new Error('signing base URL is not configured');
  if (!request?.id || !signer?.id) throw new Error('cannot build signing link');
  return `${baseUrl.replace(/\/+$/, '')}/sign/${encodeURIComponent(request.id)}/${encodeURIComponent(signer.id)}`;
}
