import React from 'react';
import { useWorkspaceStore } from '../../store/workspaceStore';
import { Trash2 } from 'lucide-react';
import { ConsoleMessage } from '../../types/blocks';

function ConsoleMessageComponent({ message }: { message: ConsoleMessage }) {
  const iconMap = {
    info: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    success: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    error: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    warning: (
      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    ),
  };
  
  const colorMap = {
    info: 'text-info-500',
    success: 'text-success-500',
    error: 'text-error-500',
    warning: 'text-warning-500',
  };
  
  const bgMap = {
    info: 'bg-info-500/10',
    success: 'bg-success-50',
    error: 'bg-error-50',
    warning: 'bg-warning-500/10',
  };
  
  const time = new Date(message.timestamp).toLocaleTimeString();
  
  return (
    <div className={`flex items-start gap-3 p-3 rounded-lg ${bgMap[message.type]}`}>
      <span className={colorMap[message.type]}>{iconMap[message.type]}</span>
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-code ${colorMap[message.type]} break-words`}>
          {message.message}
        </p>
        <p className="text-xs text-text-secondary mt-1">{time}</p>
      </div>
    </div>
  );
}

export function ExecutionConsole() {
  const { consoleMessages, compilationStatus, clearConsole } = useWorkspaceStore();
  const scrollRef = React.useRef<HTMLDivElement>(null);
  
  // Auto-scroll to bottom when new messages arrive
  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [consoleMessages]);
  
  const statusBadge = {
    idle: { label: 'Ready', color: 'bg-text-secondary/20 text-text-secondary' },
    compiling: { label: 'Compiling...', color: 'bg-primary-50 text-primary-500 animate-pulse' },
    success: { label: 'Compiled Successfully', color: 'bg-success-50 text-success-500' },
    error: { label: 'Compilation Failed', color: 'bg-error-50 text-error-500' },
  };
  
  const status = statusBadge[compilationStatus];
  
  return (
    <div className="fixed right-0 top-[calc(72px+60vh)] bottom-0 w-[30%] glass-panel border-l border-t border-white/30 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/20">
        <div className="flex items-center gap-3">
          <h2 className="text-2xl font-heading font-semibold text-text-primary">
            WebAssembly Output
          </h2>
          
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${status.color}`}>
            {status.label}
          </span>
        </div>
        
        <button
          onClick={clearConsole}
          className="p-2 hover:bg-error-50/50 rounded-lg transition-all group"
          title="Clear Console"
        >
          <Trash2 className="w-5 h-5 text-text-secondary group-hover:text-error-500" />
        </button>
      </div>
      
      {/* Output Display */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-6 bg-black/5"
      >
        {consoleMessages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-text-secondary">
            <div className="text-center">
              <svg className="w-16 h-16 mx-auto mb-4 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <p className="text-sm">Console output will appear here</p>
              <p className="text-xs mt-2 opacity-70">Click "Run" to execute your program</p>
            </div>
          </div>
        ) : (
          <div className="space-y-2">
            {consoleMessages.map(message => (
              <ConsoleMessageComponent key={message.id} message={message} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
