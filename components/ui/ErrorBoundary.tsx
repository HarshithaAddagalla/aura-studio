"use client";

import { Component, type ErrorInfo, type ReactNode } from "react";
import { GradientButton } from "./GradientButton";

interface Props {
  children: ReactNode;
  /** label shown in the cinematic fallback */
  context?: string;
  onReset?: () => void;
}

interface State {
  hasError: boolean;
  message: string;
}

/** Cinematic error boundary — replaces React's default white-screen crash. */
export class ErrorBoundary extends Component<Props, State> {
  override state: State = { hasError: false, message: "" };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, message: error.message };
  }

  override componentDidCatch(error: Error, info: ErrorInfo): void {
    // In production this would report to an error tracker.
    console.error("[AuraStudio] boundary caught:", error, info.componentStack);
  }

  private reset = (): void => {
    this.setState({ hasError: false, message: "" });
    this.props.onReset?.();
  };

  override render(): ReactNode {
    if (!this.state.hasError) return this.props.children;

    return (
      <div
        role="alert"
        className="relative flex min-h-[320px] flex-col items-center justify-center overflow-hidden rounded-lg border border-danger/30 bg-card px-8 py-12 text-center"
      >
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-danger/5 to-transparent" />
        <div className="pointer-events-none absolute -inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-danger/50 to-transparent" />
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-danger/80">
          {this.props.context ?? "Render fault"}
        </span>
        <h2 className="mt-4 font-display text-3xl text-text-primary">
          A frame dropped.
        </h2>
        <p className="mt-2 max-w-sm font-body text-sm text-text-secondary">
          Something interrupted this scene. Your work is safe — try replaying it.
        </p>
        <p className="mt-3 max-w-md truncate font-mono text-xs text-text-muted">
          {this.state.message}
        </p>
        <div className="mt-7">
          <GradientButton variant="filled" onClick={this.reset}>
            Replay scene
          </GradientButton>
        </div>
      </div>
    );
  }
}
