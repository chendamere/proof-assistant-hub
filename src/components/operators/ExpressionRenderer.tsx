import React from 'react';

// Import all operator SVGs
import OaSvg from '@/assets/operators/binary/Oa.svg';
import ObSvg from '@/assets/operators/binary/Ob.svg';
import OcSvg from '@/assets/operators/binary/Oc.svg';
import OdSvg from '@/assets/operators/binary/Od.svg';
import OeSvg from '@/assets/operators/binary/Oe.svg';
import OgSvg from '@/assets/operators/unary/Og.svg';
import OtSvg from '@/assets/operators/unary/Ot.svg';
import OnSvg from '@/assets/operators/unary/On.svg';
import OpSvg from '@/assets/operators/unary/Op.svg';
import OsSvg from '@/assets/operators/unary/Os.svg';
import OrSvg from '@/assets/operators/nullary/Or.svg';

// Relationship operators
import PbSvg from '@/assets/operators/binary/Pb.svg';
import PcSvg from '@/assets/operators/binary/Pc.svg';
import PeSvg from '@/assets/operators/binary/Pe.svg';
import PnSvg from '@/assets/operators/binary/Pn.svg';
import PneSvg from '@/assets/operators/binary/Pne.svg';
import PnlSvg from '@/assets/operators/binary/Pnl.svg';
import PnmSvg from '@/assets/operators/binary/Pnm.svg';
import PpSvg from '@/assets/operators/binary/Pp.svg';
import PsSvg from '@/assets/operators/binary/Ps.svg';

// Negated relationship operators
import nPbSvg from '@/assets/operators/binary/nPb.svg';
import nPcSvg from '@/assets/operators/binary/nPc.svg';
import nPeSvg from '@/assets/operators/binary/nPe.svg';
import nPnSvg from '@/assets/operators/binary/nPn.svg';
import nPneSvg from '@/assets/operators/binary/nPne.svg';
import nPnlSvg from '@/assets/operators/binary/nPnl.svg';
import nPnmSvg from '@/assets/operators/binary/nPnm.svg';
import nPpSvg from '@/assets/operators/binary/nPp.svg';
import nPsSvg from '@/assets/operators/binary/nPs.svg';

// Additional unary operators
import TcSvg from '@/assets/operators/unary/Tc.svg';
import TtSvg from '@/assets/operators/unary/Tt.svg';
import PuSvg from '@/assets/operators/unary/Pu.svg';
import nPuSvg from '@/assets/operators/unary/nPu.svg';

// Operator mapping
const operatorMap: Record<string, string> = {
  // Binary operators (O)
  '\\Oa': OaSvg,
  '\\Ob': ObSvg,
  '\\Oc': OcSvg,
  '\\Od': OdSvg,
  '\\Oe': OeSvg,
  
  // Unary operators
  '\\Og': OgSvg,
  '\\Ot': OtSvg,
  '\\On': OnSvg,
  '\\Op': OpSvg,
  '\\Os': OsSvg,
  '\\Or': OrSvg,
  '\\Tc': TcSvg,
  '\\Tt': TtSvg,
  '\\Pu': PuSvg,
  '\\nPu': nPuSvg,
  
  // Relationship operators (P)
  '\\Pb': PbSvg,
  '\\Pc': PcSvg,
  '\\Pe': PeSvg,
  '\\Pn': PnSvg,
  '\\Pne': PneSvg,
  '\\Pnl': PnlSvg,
  '\\Pnm': PnmSvg,
  '\\Pp': PpSvg,
  '\\Ps': PsSvg,
  
  // Negated relationship operators (nP)
  '\\nPb': nPbSvg,
  '\\nPc': nPcSvg,
  '\\nPe': nPeSvg,
  '\\nPn': nPnSvg,
  '\\nPne': nPneSvg,
  '\\nPnl': nPnlSvg,
  '\\nPnm': nPnmSvg,
  '\\nPp': nPpSvg,
  '\\nPs': nPsSvg,
};

interface ExpressionRendererProps {
  expression: string;
  size?: number;
  branchDepth?: number;
  onBranchHeightChange?: (height: number) => void;
}

/** Book/TeX → on-screen glyphs (does not change stored expressions). */
export function formatExpressionForDisplay(expr: string): string {
  return expr
    .replace(/\\sim\b/g, '~')
    .replace(/\\(n?)Pnme\b/g, (_, n) => `${n ? '!' : ''}≥`)
    .replace(/\\(n?)Pnle\b/g, (_, n) => `${n ? '!' : ''}≤`)
    .replace(/\\(n?)Nul\b/g, (_, n) => `${n ? '!' : ''}∅`)
    .replace(/\\varnothing\b/g, '∅')
    .replace(/\\Ri\b/g, '⇒')
    .replace(/\\Rq\b/g, '⇔')
    .replace(/R\\_/g, 'R_');
}

interface Token {
  type: 'operator' | 'text' | 'branch';
  value: string;
  operatorSrc?: string;
  branchData?: {
    type: 'Bb' | 'Blb' | 'Br' | 'Brb' | 'Bls' | 'Brs';
    condition: string;
    branch1: string;
    branch2: string;
  };
}

// Parse branch expressions: \Bb{cond}{b1}{b2}, \Blb{cond}{b1}{b2}, \Brb{b1}{b2}, \Brs{b1}{b2}
const parseBranchExpression = (expr: string): { match: boolean; branchData?: Token['branchData']; remaining: string } => {
  // Longest first so \Brs matches before \Br, \Bls before \Bl
  const branchPatterns = ['\\Blb', '\\Bls', '\\Brb', '\\Brs', '\\Bb', '\\Bs', '\\Br'];
  
  for (const pattern of branchPatterns) {
    if (expr.startsWith(pattern)) {
      let remaining = expr.slice(pattern.length);
      const rawType = pattern.slice(1);
      // Brb, Brs, Br: 2 braces (no condition). Bb, Bs, Blb, Bls: 3 braces (cond, b1, b2)
      const braceCount = (rawType === 'Brb' || rawType === 'Brs' || rawType === 'Br') ? 2 : 3;
      const braces: string[] = [];
      
      for (let i = 0; i < braceCount; i++) {
        if (!remaining.startsWith('{')) {
          return { match: false, remaining: expr };
        }
        
        let depth = 0;
        let content = '';
        let j = 0;
        
        for (; j < remaining.length; j++) {
          const char = remaining[j];
          if (char === '{') {
            depth++;
            if (depth > 1) content += char;
          } else if (char === '}') {
            depth--;
            if (depth === 0) break;
            content += char;
          } else {
            content += char;
          }
        }
        
        if (depth !== 0) {
          return { match: false, remaining: expr };
        }
        
        braces.push(content);
        remaining = remaining.slice(j + 1);
      }
      
      const type = (rawType === 'Bs' ? 'Bb' : rawType) as 'Bb' | 'Blb' | 'Br' | 'Brb' | 'Bls' | 'Brs';
      // Trim leading/trailing commas and whitespace from condition (e.g. ",m \Pe n," -> "m \Pe n")
      const condRaw = braceCount === 3 ? braces[0] : '';
      const condition = condRaw.replace(/^[\s,]+|[\s,]+$/g, '').trim();
      return {
        match: true,
        branchData: {
          type,
          condition,
          branch1: braceCount === 3 ? braces[1] : braces[0],
          branch2: braceCount === 3 ? braces[2] : braces[1],
        },
        remaining,
      };
    }
  }
  
  return { match: false, remaining: expr };
};

// Parse the expression into tokens
const parseExpression = (expr: string): Token[] => {
  const tokens: Token[] = [];
  let remaining = expr;
  
  // Sort operators by length (longest first) to match longer operators first
  const sortedOperators = Object.keys(operatorMap).sort((a, b) => b.length - a.length);
  
  while (remaining.length > 0) {
    let matched = false;
    
    // Try to match branch expressions first
    const branchResult = parseBranchExpression(remaining);
    if (branchResult.match && branchResult.branchData) {
      tokens.push({
        type: 'branch',
        value: remaining.slice(0, remaining.length - branchResult.remaining.length),
        branchData: branchResult.branchData,
      });
      remaining = branchResult.remaining;
      matched = true;
      continue;
    }
    
    // Try to match an operator
    for (const op of sortedOperators) {
      if (remaining.startsWith(op)) {
        tokens.push({
          type: 'operator',
          value: op,
          operatorSrc: operatorMap[op],
        });
        remaining = remaining.slice(op.length);
        matched = true;
        break;
      }
    }
    
    if (!matched) {
      // If no operator matched, take the next character as text
      const char = remaining[0];
      
      // If the last token is text, append to it
      if (tokens.length > 0 && tokens[tokens.length - 1].type === 'text') {
        tokens[tokens.length - 1].value += char;
      } else {
        tokens.push({
          type: 'text',
          value: char,
        });
      }
      remaining = remaining.slice(1);
    }
  }
  
  return tokens;
};

/**
 * Display-only: hide the outer comma next to half-brackets.
 * - \Brs: comma immediately before the branch opens
 * - \Blb: comma immediately after the branch closes
 * Arm-internal commas are left alone.
 */
function hideOuterBlbBrsCommas(tokens: Token[]): Token[] {
  const out = tokens.map((t) =>
    t.type === 'text' ? { ...t, value: t.value } : t.type === 'branch' ? { ...t, branchData: t.branchData } : { ...t }
  );
  for (let i = 0; i < out.length; i++) {
    const tok = out[i]!;
    if (tok.type !== 'branch' || !tok.branchData) continue;
    if (tok.branchData.type === 'Brs') {
      const prev = out[i - 1];
      if (prev?.type === 'text') {
        prev.value = prev.value.replace(/,(\s*)$/, '$1');
      }
    } else if (tok.branchData.type === 'Blb') {
      const next = out[i + 1];
      if (next?.type === 'text') {
        next.value = next.value.replace(/^(\s*),/, '$1');
      }
    }
  }
  return out;
}

// Branch component for rendering bracket-style branches
const BranchRenderer: React.FC<{
  branchData: Token['branchData'];
  size: number;
  depth?: number;
  onChildHeightChange?: (height: number) => void;
}> = ({ branchData, size, depth = 0, onChildHeightChange }) => {
  const minArmHeight = Math.max(size * 1.2, 14);
  const [bracketHeight, setBracketHeight] = React.useState(() => minArmHeight * 2 + size * 2.5 + size);
  const [branch1Height, setBranch1Height] = React.useState(0);
  const [branch2Height, setBranch2Height] = React.useState(0);
  const contentColumnRef = React.useRef<HTMLSpanElement>(null);
  const reportedHeightRef = React.useRef(0);

  if (!branchData) return null;

  const { type, condition, branch1, branch2 } = branchData;

  const handleBranch1HeightChange = React.useCallback((childHeight: number) => {
    setBranch1Height(childHeight);
  }, []);

  const handleBranch2HeightChange = React.useCallback((childHeight: number) => {
    setBranch2Height(childHeight);
  }, []);

  // Size the bracket from measured column + nested arm reports (no shrink factor)
  React.useLayoutEffect(() => {
    const gap = size * 2.5;
    const pad = size;
    const arm1 = Math.max(branch1Height, minArmHeight);
    const arm2 = Math.max(branch2Height, minArmHeight);
    let total = arm1 + arm2 + gap + pad;
    const measured = contentColumnRef.current?.offsetHeight ?? 0;
    if (measured > 0) total = Math.max(total, measured);
    setBracketHeight((prev) => (Math.abs(prev - total) < 0.5 ? prev : total));
    if (onChildHeightChange && Math.abs(reportedHeightRef.current - total) >= 0.5) {
      reportedHeightRef.current = total;
      onChildHeightChange(total);
    }
  }, [branch1Height, branch2Height, minArmHeight, size, onChildHeightChange, branch1, branch2]);

  // Re-measure after paint when nested content settles
  React.useEffect(() => {
    const el = contentColumnRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => {
      const h = el.offsetHeight;
      if (h <= 0) return;
      setBracketHeight((prev) => (Math.abs(prev - h) < 0.5 ? prev : h));
      if (onChildHeightChange && Math.abs(reportedHeightRef.current - h) >= 0.5) {
        reportedHeightRef.current = h;
        onChildHeightChange(h);
      }
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [onChildHeightChange, branch1, branch2]);

  const renderBranchContent = (content: string, isBranch1: boolean): React.ReactNode => {
    if (!content.trim()) return <span className="opacity-0">.</span>;
    return (
      <ExpressionRenderer
        expression={content}
        size={size}
        branchDepth={depth + 1}
        onBranchHeightChange={isBranch1 ? handleBranch1HeightChange : handleBranch2HeightChange}
      />
    );
  };

  const content1 = renderBranchContent(branch1, true);
  const content2 = renderBranchContent(branch2, false);

  const showLeftBracket = type === 'Bb' || type === 'Blb' || type === 'Bls';
  const showRightBracket = type === 'Bb' || type === 'Br' || type === 'Brb' || type === 'Brs';
  const leftBracketClass = 'border-l border-t border-b border-foreground';
  const rightBracketClass = 'border-r border-t border-b border-foreground';

  return (
    <span className="inline-flex items-center align-middle">
      {condition && (
        <span className="inline-flex items-center">
          <ExpressionRenderer expression={condition} size={size} />
        </span>
      )}

      <span
        className="inline-flex items-center branch-bracket-group"
        style={{
          boxSizing: 'border-box',
          paddingLeft: '10px',
          minHeight: `${bracketHeight}px`,
        }}
      >
        {showLeftBracket && (
          <span
            className={`${leftBracketClass} flex-shrink-0`}
            style={{
              width: '3px',
              height: `${bracketHeight}px`,
              alignSelf: 'center',
            }}
          />
        )}

        <span
          ref={contentColumnRef}
          className="inline-flex flex-col justify-between"
          style={{
            minWidth: '12px',
            gap: `${size * 2.5}px`,
            padding: `${size * 0.5}px 0`,
          }}
        >
          <span
            className="inline-flex items-center px-1 whitespace-nowrap"
            style={{
              minHeight: `${minArmHeight}px`,
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            {content1}
          </span>

          <span
            className="inline-flex items-center px-1 whitespace-nowrap"
            style={{
              minHeight: `${minArmHeight}px`,
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            {content2}
          </span>
        </span>

        {showRightBracket && (
          <span
            className={`${rightBracketClass} flex-shrink-0`}
            style={{
              width: '3px',
              height: `${bracketHeight}px`,
              alignSelf: 'center',
            }}
          />
        )}
      </span>
    </span>
  );
};

export const ExpressionRenderer: React.FC<ExpressionRendererProps> = ({ expression, size = 16, branchDepth = 0, onBranchHeightChange }) => {
  if (!expression.trim()) {
    return (
      <span className="text-muted-foreground italic text-sm">Enter an expression above...</span>
    );
  }

  const tokens = hideOuterBlbBrsCommas(parseExpression(formatExpressionForDisplay(expression)));
  // Increase size by 20%; round to whole pixels so glyphs stay crisp under dialog transforms
  const adjustedSize = Math.round(size * 1.2);

  const minContainerHeight = size * 1.8;
  const minContainerWidth = size * 2.5;

  return (
    <span
      className="inline-flex items-center flex-wrap gap-0.5"
      style={{
        minHeight: `${minContainerHeight}px`,
        minWidth: `${minContainerWidth}px`,
      }}
    >
      {tokens.map((token, index) => {
        if (token.type === 'branch' && token.branchData) {
          return (
            <span key={index} className="inline-flex whitespace-nowrap">
              <BranchRenderer
                branchData={token.branchData}
                size={size}
                depth={branchDepth}
                onChildHeightChange={onBranchHeightChange}
              />
            </span>
          );
        } else if (token.type === 'operator' && token.operatorSrc) {
          const isPuOperator = token.value === '\\Pu' || token.value === '\\nPu';
          const opSize = Math.round(isPuOperator ? adjustedSize * 1.35 : adjustedSize);
          return (
            <span key={index} className="inline-flex whitespace-nowrap">
              <img
                src={token.operatorSrc}
                alt={token.value}
                title={token.value}
                style={{ width: opSize, height: opSize, verticalAlign: 'middle', imageRendering: 'auto' }}
                className="inline-block align-middle dark:invert dark:brightness-0 dark:invert"
                draggable={false}
              />
            </span>
          );
        } else {
          return (
            <span key={index} className="font-mono text-foreground text-sm whitespace-nowrap inline-flex">
              {token.value}
            </span>
          );
        }
      })}
    </span>
  );
};

export default ExpressionRenderer;
