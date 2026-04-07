import React, { type ReactNode } from "react"
import { Scale } from "lucide-react"

interface Props { children: ReactNode }
interface State { hasError: boolean; message: string }

// React 19 class component: `declare` is required to expose inherited
// Component members (state, props, setState) to the TypeScript compiler.
export class ErrorBoundary extends React.Component<Props, State> {
  declare state: State
  declare props: Readonly<Props>
  declare setState: React.Component<Props, State>["setState"]

  constructor(props: Props) {
    super(props)
    this.state = { hasError: false, message: "" }
  }

  static getDerivedStateFromError(error: unknown): State {
    return {
      hasError: true,
      message: error instanceof Error ? error.message : "An unexpected error occurred.",
    }
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
          <Scale className="h-12 w-12 text-lex-primary/30 mb-6" />
          <h2 className="font-serif text-2xl text-lex-primary mb-2">Something went wrong</h2>
          <p className="text-lex-text/60 max-w-sm mb-6">{this.state.message}</p>
          <button
            onClick={() => this.setState({ hasError: false, message: "" })}
            className="px-5 py-2.5 bg-lex-primary text-white rounded-lg text-sm font-medium hover:bg-lex-primary/90 transition-colors"
          >
            Try again
          </button>
        </div>
      )
    }
    return this.props.children
  }
}
