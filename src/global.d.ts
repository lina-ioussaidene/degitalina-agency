declare module 'react' {
  export type ReactNode = any;
  export type ReactElement = any;
  export type Dispatch<A> = (value: A) => void;
  export type SetStateAction<S> = S | ((prev: S) => S);

  export function useState<S = any>(initial?: S | (() => S)): [S, Dispatch<SetStateAction<S>>];
  export function useEffect(...args: any[]): any;
  export function createContext<T = any>(defaultValue: T): any;
  export function useContext<T = any>(context: any): T;
  export function useRef<T = any>(initial?: T): { current: T | null };
  export function useCallback(...args: any[]): any;
  export function useMemo(...args: any[]): any;

  export const Fragment: any;
  const React: any;
  export default React;
}

declare module 'react/jsx-runtime' {
  const jsx: any;
  export = jsx;
}

declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}
