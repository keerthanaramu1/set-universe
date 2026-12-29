import React, { useId } from 'react';

export function VennDiagram({
  labelA = 'A',
  labelB = 'B',
  labelU = 'U',
  highlight = 'none', // none | union | intersection | diffAB | diffBA | compA | compB | outside | onlyA | onlyB | both
  disjoint = false,
  placements = null, // { onlyA: [], both: [], onlyB: [], outside: [] }
  onRegionClick = null,
  onRegionDrop = null,
  activeHighlightLabel = '',
  interactive = false,
  height = 290,
  colorA = '#7545D9',
  colorB = '#0EA5E9',
  highlightColor = '#FFD65A',
  selectedChip = null,
}) {
  const uid = useId().replace(/:/g, '');
  const cxA = disjoint ? 165 : 195;
  const cxB = disjoint ? 355 : 325;
  const cy = 158;
  const r = disjoint ? 86 : 102;

  const isUnion = highlight === 'union';
  const isInter = highlight === 'intersection' || highlight === 'both';
  const isDiffAB = highlight === 'diffAB' || highlight === 'onlyA';
  const isDiffBA = highlight === 'diffBA' || highlight === 'onlyB';
  const isCompA = highlight === 'compA';
  const isCompB = highlight === 'compB';
  const isOutside = highlight === 'outside';

  const handleDragOver = (e) => {
    if (onRegionDrop) e.preventDefault();
  };

  const handleDrop = (region) => (e) => {
    e.preventDefault();
    if (!onRegionDrop) return;
    const item = e.dataTransfer.getData('text/plain');
    if (item) onRegionDrop(item, region);
  };

  const handleClick = (region) => () => {
    if (onRegionClick) onRegionClick(region);
  };

  const renderTokens = (items, x, y, maxPerRow = 3, color = '#29243D') => {
    if (!items || items.length === 0) return null;
    const lineCount = Math.ceil(items.length / maxPerRow);
    const startY = y - ((lineCount - 1) * 26) / 2;
    return items.map((item, idx) => {
      const row = Math.floor(idx / maxPerRow);
      const col = idx % maxPerRow;
      const itemsInRow = Math.min(maxPerRow, items.length - row * maxPerRow);
      const tx = x + (col - (itemsInRow - 1) / 2) * 34;
      const ty = startY + row * 28;
      return (
        <g key={`${item}-${idx}`} transform={`translate(${tx}, ${ty})`} style={{ pointerEvents: 'none' }}>
          <rect
            x="-15"
            y="-12"
            width="30"
            height="24"
            rx="10"
            fill="#FFFFFF"
            stroke={color}
            strokeWidth="2"
          />
          <text
            textAnchor="middle"
            dominantBaseline="central"
            fontSize="12"
            fontWeight="800"
            fill="#29243D"
            fontFamily="Fredoka, sans-serif"
          >
            {String(item).length > 3 ? String(item).slice(0, 3) : item}
          </text>
        </g>
      );
    });
  };

  const cursorStyle = interactive || onRegionClick ? { cursor: 'pointer' } : undefined;

  return (
    <div style={{ width: '100%' }}>
      <svg
        viewBox="0 0 520 310"
        role="img"
        aria-label={`Interactive Venn diagram for sets ${labelA} and ${labelB} inside universal set ${labelU}${activeHighlightLabel ? `, highlighting ${activeHighlightLabel}` : ''}`}
        style={{
          width: '100%',
          maxHeight: `${height}px`,
          display: 'block',
          margin: '0 auto',
          borderRadius: '22px',
          background: '#FAF8FF',
          border: '2.5px solid rgba(117, 69, 217, 0.22)',
        }}
      >
        <defs>
          <clipPath id={`clipA-${uid}`}>
            <circle cx={cxA} cy={cy} r={r} />
          </clipPath>
          <clipPath id={`clipB-${uid}`}>
            <circle cx={cxB} cy={cy} r={r} />
          </clipPath>
          <mask id={`maskCompA-${uid}`}>
            <rect x="16" y="16" width="488" height="278" rx="18" fill="white" />
            <circle cx={cxA} cy={cy} r={r} fill="black" />
          </mask>
          <mask id={`maskCompB-${uid}`}>
            <rect x="16" y="16" width="488" height="278" rx="18" fill="white" />
            <circle cx={cxB} cy={cy} r={r} fill="black" />
          </mask>
          <mask id={`maskOutside-${uid}`}>
            <rect x="16" y="16" width="488" height="278" rx="18" fill="white" />
            <circle cx={cxA} cy={cy} r={r} fill="black" />
            <circle cx={cxB} cy={cy} r={r} fill="black" />
          </mask>
          <mask id={`maskOnlyA-${uid}`}>
            <rect x="0" y="0" width="520" height="310" fill="white" />
            <circle cx={cxB} cy={cy} r={r} fill="black" />
          </mask>
          <mask id={`maskOnlyB-${uid}`}>
            <rect x="0" y="0" width="520" height="310" fill="white" />
            <circle cx={cxA} cy={cy} r={r} fill="black" />
          </mask>
        </defs>

        {/* Universal Set Rectangle */}
        <rect
          x="16"
          y="16"
          width="488"
          height="278"
          rx="18"
          fill={selectedChip ? '#F5F0FF' : '#FFFFFF'}
          stroke="#39216F"
          strokeWidth="3"
          style={cursorStyle}
          onClick={handleClick('outside')}
          onDragOver={handleDragOver}
          onDrop={handleDrop('outside')}
        />

        {/* Complement & Outside Highlights */}
        {isCompA && (
          <rect
            x="16"
            y="16"
            width="488"
            height="278"
            rx="18"
            fill={highlightColor}
            fillOpacity="0.58"
            mask={`url(#maskCompA-${uid})`}
            style={{ pointerEvents: 'none' }}
          />
        )}
        {isCompB && (
          <rect
            x="16"
            y="16"
            width="488"
            height="278"
            rx="18"
            fill={highlightColor}
            fillOpacity="0.58"
            mask={`url(#maskCompB-${uid})`}
            style={{ pointerEvents: 'none' }}
          />
        )}
        {isOutside && (
          <rect
            x="16"
            y="16"
            width="488"
            height="278"
            rx="18"
            fill={highlightColor}
            fillOpacity="0.6"
            mask={`url(#maskOutside-${uid})`}
            style={{ pointerEvents: 'none' }}
          />
        )}

        {/* Base Circle A */}
        <circle
          cx={cxA}
          cy={cy}
          r={r}
          fill={isUnion ? highlightColor : colorA}
          fillOpacity={isUnion ? 0.55 : 0.12}
          stroke={colorA}
          strokeWidth="3.5"
          style={cursorStyle}
          onClick={handleClick('onlyA')}
          onDragOver={handleDragOver}
          onDrop={handleDrop('onlyA')}
        />

        {/* Base Circle B */}
        <circle
          cx={cxB}
          cy={cy}
          r={r}
          fill={isUnion ? highlightColor : colorB}
          fillOpacity={isUnion ? 0.55 : 0.12}
          stroke={colorB}
          strokeWidth="3.5"
          style={cursorStyle}
          onClick={handleClick('onlyB')}
          onDragOver={handleDragOver}
          onDrop={handleDrop('onlyB')}
        />

        {/* Exact Region Highlights */}
        {isDiffAB && (
          <circle
            cx={cxA}
            cy={cy}
            r={r}
            fill={highlightColor}
            fillOpacity="0.7"
            mask={`url(#maskOnlyA-${uid})`}
            style={{ pointerEvents: 'none' }}
          />
        )}
        {isDiffBA && (
          <circle
            cx={cxB}
            cy={cy}
            r={r}
            fill={highlightColor}
            fillOpacity="0.7"
            mask={`url(#maskOnlyB-${uid})`}
            style={{ pointerEvents: 'none' }}
          />
        )}
        {!disjoint && isInter && (
          <g clipPath={`url(#clipA-${uid})`} style={{ pointerEvents: 'none' }}>
            <circle cx={cxB} cy={cy} r={r} fill={highlightColor} fillOpacity="0.82" />
          </g>
        )}

        {/* Interactive invisible overlay for intersection tap/drop */}
        {!disjoint && (interactive || onRegionClick || onRegionDrop) && (
          <g clipPath={`url(#clipA-${uid})`}>
            <circle
              cx={cxB}
              cy={cy}
              r={r}
              fill="transparent"
              style={{ cursor: 'pointer' }}
              onClick={handleClick('both')}
              onDragOver={handleDragOver}
              onDrop={handleDrop('both')}
            />
          </g>
        )}

        {/* Re-draw crisp outlines on top of highlights */}
        <circle cx={cxA} cy={cy} r={r} fill="none" stroke={colorA} strokeWidth="3.5" style={{ pointerEvents: 'none' }} />
        <circle cx={cxB} cy={cy} r={r} fill="none" stroke={colorB} strokeWidth="3.5" style={{ pointerEvents: 'none' }} />

        {/* Labels */}
        <g style={{ pointerEvents: 'none' }}>
          <rect x="28" y="26" width="38" height="28" rx="9" fill="#39216F" />
          <text x="47" y="40" textAnchor="middle" dominantBaseline="central" fill="#FFFFFF" fontSize="14" fontWeight="700" fontFamily="Fredoka, sans-serif">
            {labelU}
          </text>

          <text
            x={disjoint ? cxA : cxA - 42}
            y={disjoint ? cy - r - 12 : cy - r - 12}
            textAnchor="middle"
            fill={colorA}
            fontSize="16"
            fontWeight="700"
            fontFamily="Fredoka, sans-serif"
          >
            {labelA}
          </text>
          <text
            x={disjoint ? cxB : cxB + 42}
            y={disjoint ? cy - r - 12 : cy - r - 12}
            textAnchor="middle"
            fill={colorB}
            fontSize="16"
            fontWeight="700"
            fontFamily="Fredoka, sans-serif"
          >
            {labelB}
          </text>

          {/* Subtle region hints when interactive */}
          {interactive && !placements?.onlyA?.length && (
            <text x={disjoint ? cxA : cxA - 44} y={cy} textAnchor="middle" fontSize="11" fontWeight="700" fill="#6D5E91">
              {labelA} only
            </text>
          )}
          {interactive && !disjoint && !placements?.both?.length && (
            <text x={(cxA + cxB) / 2} y={cy} textAnchor="middle" fontSize="11" fontWeight="700" fill="#39216F">
              Both
            </text>
          )}
          {interactive && !placements?.onlyB?.length && (
            <text x={disjoint ? cxB : cxB + 44} y={cy} textAnchor="middle" fontSize="11" fontWeight="700" fill="#0E6D99">
              {labelB} only
            </text>
          )}
          {interactive && !placements?.outside?.length && (
            <text x="435" y="274" textAnchor="middle" fontSize="11" fontWeight="700" fill="#5C5477">
              Outside ({labelU})
            </text>
          )}
        </g>

        {/* Placed tokens */}
        {placements && (
          <>
            {renderTokens(placements.onlyA, disjoint ? cxA : cxA - 44, cy, 2, colorA)}
            {!disjoint && renderTokens(placements.both, (cxA + cxB) / 2, cy, 2, '#D97706')}
            {renderTokens(placements.onlyB, disjoint ? cxB : cxB + 44, cy, 2, colorB)}
            {renderTokens(placements.outside, 260, 274, 5, '#39216F')}
          </>
        )}
      </svg>

      {activeHighlightLabel && (
        <div
          style={{
            textAlign: 'center',
            marginTop: '10px',
            fontWeight: 800,
            color: '#39216F',
            fontSize: '0.95rem',
          }}
        >
          Highlighted: <span className="math-pill">{activeHighlightLabel}</span>
        </div>
      )}
    </div>
  );
}

export function ThreeSetVenn({
  labelA = 'Music',
  labelB = 'Art',
  labelC = 'Sports',
  counts = { a: 4, b: 3, c: 5, ab: 2, bc: 1, ac: 2, abc: 3 },
}) {
  return (
    <svg
      viewBox="0 0 460 330"
      role="img"
      aria-label={`Three-set Venn diagram for ${labelA}, ${labelB}, and ${labelC}`}
      style={{
        width: '100%',
        maxHeight: '280px',
        display: 'block',
        margin: '0 auto',
        borderRadius: '20px',
        background: '#FFFFFF',
        border: '2.5px solid rgba(117, 69, 217, 0.22)',
      }}
    >
      <rect x="14" y="14" width="432" height="302" rx="16" fill="#FAF8FF" stroke="#39216F" strokeWidth="2.5" />
      <text x="32" y="38" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="14" fill="#39216F">U</text>

      <circle cx="185" cy="135" r="82" fill="#7545D9" fillOpacity="0.16" stroke="#7545D9" strokeWidth="3" />
      <circle cx="275" cy="135" r="82" fill="#0EA5E9" fillOpacity="0.16" stroke="#0EA5E9" strokeWidth="3" />
      <circle cx="230" cy="212" r="82" fill="#FF819B" fillOpacity="0.18" stroke="#E11D48" strokeWidth="3" />

      <text x="140" y="48" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="14" fill="#7545D9">{labelA}</text>
      <text x="305" y="48" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="14" fill="#0284C7">{labelB}</text>
      <text x="230" y="309" textAnchor="middle" fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="14" fill="#BE123C">{labelC}</text>

      {/* Region counts */}
      <g fontFamily="Fredoka, sans-serif" fontWeight="700" fontSize="17" textAnchor="middle" dominantBaseline="central" fill="#29243D">
        <text x="150" y="114">{counts.a}</text>
        <text x="310" y="114">{counts.b}</text>
        <text x="230" y="255">{counts.c}</text>
        <text x="230" y="106" fontSize="15" fill="#4338CA">{counts.ab}</text>
        <text x="186" y="190" fontSize="15" fill="#9D174D">{counts.ac}</text>
        <text x="274" y="190" fontSize="15" fill="#0F766E">{counts.bc}</text>
        <circle cx="230" cy="162" r="20" fill="#FFD65A" stroke="#39216F" strokeWidth="2.5" />
        <text x="230" y="162" fontSize="16" fill="#29243D">{counts.abc}</text>
      </g>
    </svg>
  );
}

