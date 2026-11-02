import React, { createContext, useContext, useMemo } from 'react';
import type { ExpressionParseMode } from '@engine/inferenceRules/operatorFirst';

export type { ExpressionParseMode };

interface ExpressionParseContextValue {
  mode: ExpressionParseMode;
  setMode: (mode: ExpressionParseMode) => void;
  /** Mark a user-typed expression so the checker reads it in the selected mode. Stored rules stay unmarked. */
  prepare: (expr: string) => string;
  /** Book form for on-screen rendering. Stored expressions are already in this form. */
  display: (expr: string) => string;
  /** Book form for comparing a typed rule with the stored database. */
  toBook: (expr: string) => string;
}

const ExpressionParseContext = createContext<ExpressionParseContextValue | null>(null);

const identity = (expr: string) => expr;
const noopSetMode = (_mode: ExpressionParseMode) => {};

/** Always book/normal order (operator-first disabled). */
export const ExpressionParseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const value = useMemo<ExpressionParseContextValue>(
    () => ({
      mode: 'normal',
      setMode: noopSetMode,
      prepare: identity,
      display: identity,
      toBook: identity,
    }),
    []
  );

  return <ExpressionParseContext.Provider value={value}>{children}</ExpressionParseContext.Provider>;
};

export function useExpressionParseMode(): ExpressionParseContextValue {
  const ctx = useContext(ExpressionParseContext);
  if (!ctx) {
    return {
      mode: 'normal',
      setMode: noopSetMode,
      prepare: identity,
      display: identity,
      toBook: identity,
    };
  }
  return ctx;
}
