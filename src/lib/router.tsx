"use client";

// Adaptador entre o roteador do design (hash router com estado de navegação)
// e o App Router do Next.js. Mantém a mesma API usada pelos componentes:
// useRouter() -> { path, state, navigate }, <Link to state>, matchPath e scrollToSection.

import NextLink from "next/link";
import { usePathname, useRouter as useNextRouter } from "next/navigation";
import {
  createContext,
  forwardRef,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type AnchorHTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from "react";

export type NavigationState = {
  servico?: string;
  setor?: string;
};

type RouterContextValue = {
  path: string;
  state: NavigationState;
  navigate: (to: string, state?: NavigationState) => void;
};

const EXTERNAL_HREF = /^(https?:|mailto:|tel:)/;

export function normalizePath(path: string): string {
  const clean = path.split("?")[0].split("#")[0];
  return !clean || clean === "/" ? "/" : "/" + clean.replace(/^\/+|\/+$/g, "");
}

const RouterContext = createContext<RouterContextValue>({
  path: "/",
  state: {},
  navigate: () => {},
});

export function RouterProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const nextRouter = useNextRouter();
  const path = normalizePath(pathname ?? "/");
  const [state, setState] = useState<NavigationState>({});

  // O design sempre volta ao topo, sem animação, quando a rota muda.
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [path]);

  const navigate = useCallback(
    (to: string, nextState: NavigationState = {}) => {
      setState(nextState);
      nextRouter.push(normalizePath(to), { scroll: false });
    },
    [nextRouter],
  );

  const value = useMemo(() => ({ path, state, navigate }), [path, state, navigate]);
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export function useRouter() {
  return useContext(RouterContext);
}

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: string;
  state?: NavigationState;
};

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { to, state, onClick, children, ...rest },
  ref,
) {
  const { navigate } = useRouter();
  const external = EXTERNAL_HREF.test(to);

  if (external) {
    return (
      <a ref={ref} href={to} onClick={onClick} {...rest}>
        {children}
      </a>
    );
  }

  const href = normalizePath(to);
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (
      event.defaultPrevented ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    )
      return;
    event.preventDefault();
    navigate(href, state);
  };

  return (
    <NextLink ref={ref} href={href} scroll={false} onClick={handleClick} {...rest}>
      {children}
    </NextLink>
  );
});

export function matchPath(pattern: string, path: string): Record<string, string> | null {
  const patternParts = normalizePath(pattern).split("/").filter(Boolean);
  const pathParts = normalizePath(path).split("/").filter(Boolean);
  if (patternParts.length !== pathParts.length) return null;
  const params: Record<string, string> = {};
  for (let i = 0; i < patternParts.length; i++) {
    if (patternParts[i].startsWith(":")) params[patternParts[i].slice(1)] = pathParts[i];
    else if (patternParts[i] !== pathParts[i]) return null;
  }
  return params;
}

export function scrollToSection(id: string) {
  const element = document.getElementById(id);
  if (!element) return;
  const top = element.getBoundingClientRect().top + window.scrollY - 90;
  window.scrollTo({ top, behavior: "smooth" });
}
