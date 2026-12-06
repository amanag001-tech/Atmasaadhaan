import { renderToString } from 'react-dom/server';
import App, { resolveAppRoute } from './App';
import { BlogPost, PagePath, ProgramItem } from './types';

export interface SsrRenderResult {
  html: string;
  resolvedPath: PagePath;
  statusCode: number;
}

export function renderRouteMarkup(
  requestUrl: string,
  initialBlogs?: BlogPost[],
  initialPrograms?: ProgramItem[]
): SsrRenderResult {
  const { path, preselect } = resolveAppRoute(requestUrl);
  const statusCode = path === '404' ? 404 : 200;
  const html = renderToString(
    <App
      initialPath={path}
      initialPreselect={preselect}
      initialBlogs={initialBlogs}
      initialPrograms={initialPrograms}
    />
  );
  return {
    html,
    resolvedPath: path,
    statusCode,
  };
}
