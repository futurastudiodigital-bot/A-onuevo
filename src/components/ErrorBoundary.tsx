import { Component, type ErrorInfo, type ReactNode } from 'react';
import { RefreshCw, ShieldAlert } from 'lucide-react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = {
    hasError: false,
    message: '',
  };

  static getDerivedStateFromError(error: Error): State {
    let friendly = 'Ocurrió un problema inesperado. Probá recargar la página.';
    try {
      const parsed = JSON.parse(error.message) as { error?: string };
      if (parsed.error && parsed.error.toLowerCase().includes('permission')) {
        friendly = 'No se pudo completar la operación por permisos de la base de datos.';
      } else if (parsed.error && parsed.error.toLowerCase().includes('quota')) {
        friendly = 'Se alcanzó el límite diario gratuito de lectura/escritura en Firestore.';
      }
    } catch {
      if (error.message && error.message.length < 160) {
        friendly = error.message;
      }
    }
    return {
      hasError: true,
      message: friendly,
    };
  }

  componentDidCatch(error: Error, info: ErrorInfo): void {
    console.error('ErrorBoundary caught error:', error, info);
  }

  render(): ReactNode {
    if (this.state.hasError) {
      return (
        <div className="min-h-dvh bg-[#0f1115] text-[#f3efe6] flex items-center justify-center p-6">
          <div className="w-full max-w-md rounded-2xl bg-[#1a1d24] border border-[#b83b4a]/40 p-6 text-center space-y-4">
            <div className="mx-auto w-12 h-12 rounded-full bg-[#33161c] border border-[#b83b4a]/40 flex items-center justify-center">
              <ShieldAlert className="w-6 h-6 text-[#f09ca7]" aria-hidden="true" />
            </div>
            <h1 className="font-display text-2xl font-semibold text-[#f3efe6]">
              Algo interrumpió la partida
            </h1>
            <p className="text-sm text-[#c7c2b8] leading-relaxed">{this.state.message}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="w-full min-h-[48px] rounded-xl bg-[#d4af37] text-[#0f1115] font-semibold text-sm flex items-center justify-center gap-2 hover:bg-[#e9cf74] active:scale-[0.98] transition-all cursor-pointer"
            >
              <RefreshCw className="w-4 h-4" aria-hidden="true" />
              Recargar pantalla
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
