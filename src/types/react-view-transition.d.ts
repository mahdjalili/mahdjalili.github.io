import type * as React from 'react';

type ViewTransitionClassPerType = {
  default: 'none' | 'auto' | (string & {});
  [transitionType: string]: 'none' | 'auto' | (string & {});
};

type ViewTransitionClass =
  | 'none'
  | 'auto'
  | (string & {})
  | ViewTransitionClassPerType;

export interface ViewTransitionProps {
  children?: React.ReactNode;
  name?: string;
  default?: ViewTransitionClass;
  enter?: ViewTransitionClass;
  exit?: ViewTransitionClass;
  update?: ViewTransitionClass;
  share?: ViewTransitionClass;
}

declare module 'react' {
  export const unstable_ViewTransition: React.ExoticComponent<ViewTransitionProps>;
  export function unstable_addTransitionType(type: string): void;
}
