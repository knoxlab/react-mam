/**
 * 站点应用 API / 站内绝对路径基址（子路径部署友好）。
 *
 * 优先读服务端注入的 `window.__POWERCMS_API_BASE__`（如 `/cms/api/v1` 或 `/api/v1`），
 * 缺省回退 `/api/v1`。根路径部署下行为与历史硬编码完全一致。
 */

export function apiBase(): string {
  const fromBoot = (window as { __POWERCMS_API_BASE__?: string }).__POWERCMS_API_BASE__;
  return (fromBoot && fromBoot.trim()) || '/api/v1';
}

/** context path（`""` 或 `/cms`）：由 API_BASE 去掉尾部 `/api/v1` 推导。 */
export function contextPath(): string {
  const base = apiBase();
  return base.endsWith('/api/v1') ? base.slice(0, -'/api/v1'.length) : '';
}

/** 把以 `/api/v1` 开头的路径映射到当前部署的 API 根；其他站内绝对路径补 context path。 */
export function apiUrl(path: string): string {
  if (!path) return path;
  if (/^[a-z][a-z0-9+.-]*:/i.test(path) || path.startsWith('//')) return path;
  const base = apiBase();
  if (path.startsWith('/api/v1')) {
    return base + path.slice('/api/v1'.length);
  }
  if (path.startsWith('/')) {
    return contextPath() + path;
  }
  return path;
}

/** 站内交付前缀（/media-*）补 context path。 */
export function withCtx(path: string): string {
  if (!path || !path.startsWith('/') || path.startsWith('//')) return path;
  if (/^[a-z][a-z0-9+.-]*:/i.test(path)) return path;
  return contextPath() + path;
}
