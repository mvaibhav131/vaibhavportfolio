import { Component, type ErrorInfo, type ReactNode } from "react";
import { RefreshCw, WifiOff } from "lucide-react";
import { retryFailedRoutes } from "@/app/routes";
import { Container } from "@/components/ui/Section";

interface Props {
  /** Changing this (e.g. the pathname) clears a previous error, so navigating away recovers. */
  resetKey: string;
  children: ReactNode;
}

interface State {
  error: unknown;
}

/**
 * Catches a page that failed to load (typically a dropped connection while fetching its code)
 * and offers a retry instead of leaving the visitor on a blank screen.
 */
export class RouteErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: unknown): State {
    return { error: error ?? new Error("Unknown error") };
  }

  componentDidUpdate(previous: Props) {
    if (this.state.error && previous.resetKey !== this.props.resetKey) {
      this.setState({ error: null });
    }
  }

  componentDidCatch(error: unknown, info: ErrorInfo) {
    console.error("Page failed to render", error, info.componentStack);
  }

  private retry = () => {
    retryFailedRoutes();
    this.setState({ error: null });
  };

  render() {
    if (!this.state.error) return this.props.children;
    return (
      <Container className="grid min-h-[70dvh] place-items-center pt-28 pb-16">
        <div role="alert" className="max-w-md text-center">
          <span className="mx-auto mb-5 grid size-14 place-items-center rounded-2xl border border-border bg-surface/60 text-accent">
            <WifiOff className="size-6" aria-hidden />
          </span>
          <h1 className="font-display text-2xl font-semibold">
            This page didn&apos;t load
          </h1>
          <p className="mt-2 text-muted">
            The connection may have dropped while loading it. Check your network and try
            again.
          </p>
          <button
            type="button"
            onClick={this.retry}
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-gradient-accent px-6 text-sm font-medium text-accent-fg"
          >
            <RefreshCw className="size-4" aria-hidden />
            Try again
          </button>
        </div>
      </Container>
    );
  }
}
