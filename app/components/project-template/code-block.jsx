import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/cjs/styles/prism';
import { javascript } from 'react-syntax-highlighter/dist/cjs/languages/prism';

SyntaxHighlighter.registerLanguage('javascript', javascript);

export const CodeBlock = ({ code, language = 'javascript' }) => (
  <SyntaxHighlighter
    language={language}
    style={vscDarkPlus}
    customStyle={{ margin: 0, padding: '1rem', fontSize: '0.8125rem', borderRadius: 0, maxHeight: '100%' }}
    showLineNumbers
  >
    {code}
  </SyntaxHighlighter>
);
