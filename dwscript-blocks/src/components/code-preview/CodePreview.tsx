import React from 'react';
import { useWorkspaceStore } from '../../store/workspaceStore';
import { Copy, Check } from 'lucide-react';
import { Highlight, themes } from 'prism-react-renderer';

export function CodePreview() {
  const { generatedCode } = useWorkspaceStore();
  const [copied, setCopied] = React.useState(false);
  
  const handleCopy = async () => {
    await navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  return (
    <div className="fixed right-0 top-[72px] w-[30%] h-[60vh] glass-panel border-l border-white/30 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/20">
        <h2 className="text-2xl font-heading font-semibold text-text-primary">
          Generated DWScript Code
        </h2>
        
        <button
          onClick={handleCopy}
          className="p-2 hover:bg-white/20 rounded-lg transition-all"
          title="Copy Code"
        >
          {copied ? (
            <Check className="w-5 h-5 text-success-500" />
          ) : (
            <Copy className="w-5 h-5 text-text-secondary" />
          )}
        </button>
      </div>
      
      {/* Code Display */}
      <div className="flex-1 overflow-auto p-6">
        <div className="bg-black/5 rounded-xl p-4 h-full overflow-auto">
          {generatedCode ? (
            <Highlight
              theme={themes.github}
              code={generatedCode}
              language="pascal"
            >
              {({ className, style, tokens, getLineProps, getTokenProps }) => (
                <pre className="font-code text-sm leading-relaxed" style={style}>
                  {tokens.map((line, i) => (
                    <div key={i} {...getLineProps({ line })}>
                      <span className="select-none inline-block w-10 text-text-secondary/50 text-right pr-4">
                        {i + 1}
                      </span>
                      {line.map((token, key) => (
                        <span key={key} {...getTokenProps({ token })} />
                      ))}
                    </div>
                  ))}
                </pre>
              )}
            </Highlight>
          ) : (
            <div className="flex items-center justify-center h-full text-text-secondary">
              <div className="text-center">
                <svg className="w-16 h-16 mx-auto mb-4 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
                <p className="text-sm">Add blocks to generate code</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
