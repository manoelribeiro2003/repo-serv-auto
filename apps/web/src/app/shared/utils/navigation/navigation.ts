import { ActivatedRouteSnapshot, Data, Route } from '@angular/router';

export interface AutomationStep {
  readonly title: string;
}

export interface AppRouteData extends Data {
  readonly title?: string;
  readonly sidebarTitle?: string;
  readonly showOnSidebar?: boolean;
  readonly showOnHome?: boolean;
  readonly description?: string;
  readonly steps?: readonly AutomationStep[];
}

export interface AppRoute extends Route {
  data?: AppRouteData;
  children?: AppRoute[];
}

export interface NavigationItem {
  readonly title: string;
  readonly url: string;
  readonly children: readonly NavigationItem[];
}

export interface BreadcrumbItem {
  readonly title: string;
  readonly url: string;
}

export interface Automation {
  readonly title: string;
  readonly description: string;
  readonly route: string;
  readonly steps: readonly AutomationStep[];
}

export function getSidebarNavigation(
  routes: readonly AppRoute[],
  parentPath = '',
): NavigationItem[] {
  return routes
    .filter(
      (route) =>
        route.path !== undefined &&
        route.redirectTo === undefined &&
        route.data?.showOnSidebar !== false,
    )
    .map((route) => {
      const path = buildPath(parentPath, route.path);

      return {
        title: route.data?.sidebarTitle ?? route.data?.title ?? '',
        url: path,
        children: getSidebarNavigation(route.children ?? [], path),
      };
    });
}

export function getHomeAutomations(routes: readonly AppRoute[], parentPath = ''): Automation[] {
  return routes.flatMap((route) => {
    const path = buildPath(parentPath, route.path);
    const items: Automation[] = [];

    if (route.data?.showOnHome === true) {
      items.push({
        title: route.data.title ?? '',
        description: route.data.description ?? '',
        route: path,
        steps: route.data.steps ?? [],
      });
    }

    if (route.children) {
      items.push(...getHomeAutomations(route.children, path));
    }

    return items;
  });
}

export function getBreadcrumb(root: ActivatedRouteSnapshot): BreadcrumbItem[] {
  const items: BreadcrumbItem[] = [];

  let current: ActivatedRouteSnapshot | null = root;

  while (current) {
    const data: AppRouteData | undefined = current.routeConfig?.data;

    if (data?.title) {
      const path = current.pathFromRoot
        .flatMap((snapshot) => snapshot.url)
        .map((segment) => segment.path)
        .join('/');

      items.push({
        title: data.title,
        url: `/${path}`,
      });
    }

    current = current.firstChild;
  }

  return items;
}

function buildPath(parentPath: string, path: string | undefined): string {
  const segments = [parentPath, path]
    .filter(Boolean)
    .flatMap((value) => value!.split('/'))
    .filter(Boolean);

  return `/${segments.join('/')}`;
}
