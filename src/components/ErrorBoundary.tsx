import React from 'react';
import { AlertCircle, RotateCw } from 'lucide-react';

interface ErrorBoundaryProps {
  children: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  isQuotaError: boolean;
}

export class ErrorBoundary extends React.Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      isQuotaError: false,
    };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    const msg = (error?.message || '').toLowerCase();
    const isQuotaError = msg.includes('quota exceeded') || msg.includes('resource-exhausted');
    return {
      hasError: true,
      isQuotaError,
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    console.error('잠실빵 화면 오류:', error.message, errorInfo.componentStack);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleRetry = () => {
    this.setState({ hasError: false, isQuotaError: false });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#FAF6EE] text-[#1A110A] flex items-center justify-center px-4 py-10">
          <div className="w-full max-w-md bg-white rounded-3xl border-2 border-[#DFCDB7] shadow-xl p-6 sm:p-8 text-center space-y-5">
            <div className="w-14 h-14 rounded-2xl bg-[#FEF2F2] border-2 border-[#FCA5A5] text-[#991B1B] flex items-center justify-center mx-auto">
              <AlertCircle className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <h1 className="text-xl sm:text-2xl font-black text-[#140C06]">
                {this.state.isQuotaError
                  ? '잠시 이용량이 많아 연결할 수 없습니다'
                  : '화면을 불러오는 중 문제가 생겼습니다'}
              </h1>
              <p className="text-sm sm:text-base text-[#594336] font-bold leading-relaxed">
                {this.state.isQuotaError
                  ? '오늘 데이터베이스 사용 한도를 초과했습니다. 내일 다시 이용해 주세요.'
                  : '일시적인 연결 오류로 화면이 멈췄습니다. 아래 새로고침 버튼을 눌러 다시 열어 주세요.'}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button
                type="button"
                onClick={this.handleReload}
                className="flex-1 h-12 px-4 rounded-xl bg-[#8C4F27] hover:bg-[#723E1E] active:scale-95 text-white font-black text-base inline-flex items-center justify-center gap-2 shadow-sm transition-all cursor-pointer"
              >
                <RotateCw className="w-4 h-4 shrink-0" />
                <span>새로고침</span>
              </button>
              <button
                type="button"
                onClick={this.handleRetry}
                className="flex-1 h-12 px-4 rounded-xl bg-[#FAF6EE] hover:bg-[#F4EBE0] active:scale-95 border-2 border-[#DFCDB7] text-[#140C06] font-black text-base inline-flex items-center justify-center transition-all cursor-pointer"
              >
                <span>다시 시도</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
