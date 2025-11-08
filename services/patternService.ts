import { HAUSA_PATTERNS } from '../constants';

export const generateHausaPattern = (
  seed: number,
  width: number,
  height: number,
  motifsToUse: string[] = HAUSA_PATTERNS.motifs,
  density: number = 1
): string => {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  
  if (!ctx) {
      return '';
  }

  // Seeded random number generator
  let s = seed;
  const rand = () => {
    s = Math.sin(s) * 10000;
    return s - Math.floor(s);
  };

  // Background
  const colorSet = HAUSA_PATTERNS.colors[Math.floor(rand() * HAUSA_PATTERNS.colors.length)];
  const bgColor = colorSet[Math.floor(rand() * colorSet.length)];
  ctx.fillStyle = bgColor;
  ctx.fillRect(0, 0, width, height);

  // Draw multiple layers of patterns
  const layers = 3 + Math.floor(rand() * 3);
  for (let layer = 0; layer < layers; layer++) {
    const availableMotifs = motifsToUse.length > 0 ? motifsToUse : HAUSA_PATTERNS.motifs;
    const motif = availableMotifs[Math.floor(rand() * availableMotifs.length)];
    const color = colorSet[Math.floor(rand() * colorSet.length)];
    const alpha = 0.3 + rand() * 0.5;
    
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2 + rand() * 6;

    const count = Math.floor((15 + Math.floor(rand() * 25)) * density);
    
    for (let i = 0; i < count; i++) {
      const x = rand() * width;
      const y = rand() * height;
      const size = (width / 10) + rand() * (width / 5);
      const rotation = rand() * Math.PI * 2;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rotation);

      switch (motif) {
        case 'zigzag':
          ctx.beginPath();
          for (let j = 0; j < 8; j++) {
            ctx.lineTo(j * size / 8 - size / 16, (j % 2) * size / 4 - size / 8);
          }
          ctx.stroke();
          break;
        
        case 'diamonds':
          ctx.beginPath();
          ctx.moveTo(0, -size / 2);
          ctx.lineTo(size / 2, 0);
          ctx.lineTo(0, size / 2);
          ctx.lineTo(-size / 2, 0);
          ctx.closePath();
          rand() > 0.5 ? ctx.fill() : ctx.stroke();
          break;
        
        case 'triangles':
          ctx.beginPath();
          ctx.moveTo(0, -size / 2);
          ctx.lineTo(size / 2, size / 2);
          ctx.lineTo(-size / 2, size / 2);
          ctx.closePath();
          rand() > 0.5 ? ctx.fill() : ctx.stroke();
          break;
        
        case 'circles':
          ctx.beginPath();
          ctx.arc(0, 0, size / 2, 0, Math.PI * 2);
          rand() > 0.5 ? ctx.fill() : ctx.stroke();
          break;
        
        case 'waves':
          ctx.beginPath();
          ctx.moveTo(-size / 2, 0);
          ctx.quadraticCurveTo(-size / 4, -size / 4, 0, 0);
          ctx.quadraticCurveTo(size / 4, size / 4, size / 2, 0);
          ctx.stroke();
          break;
        
        case 'crescents':
          ctx.beginPath();
          ctx.arc(0, 0, size / 2, 0, Math.PI * 2);
          ctx.arc(size / 6, 0, size / 2.2, 0, Math.PI * 2);
          ctx.fill('evenodd');
          break;
      }
      ctx.restore();
    }
  }

  // Add scribble overlay
  ctx.globalAlpha = 0.4;
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 30; i++) {
    ctx.strokeStyle = colorSet[Math.floor(rand() * colorSet.length)];
    ctx.beginPath();
    const startX = rand() * width;
    const startY = rand() * height;
    ctx.moveTo(startX, startY);
    
    for (let j = 0; j < 5; j++) {
      const nextX = startX + (rand() - 0.5) * 100;
      const nextY = startY + (rand() - 0.5) * 100;
      ctx.lineTo(nextX, nextY);
    }
    ctx.stroke();
  }

  return canvas.toDataURL('image/png');
};

export const generateHausaSvg = (
  seed: number, 
  width: number, 
  height: number,
  motifsToUse: string[] = HAUSA_PATTERNS.motifs,
  density: number = 1
): string => {
  let s = seed;
  const rand = () => {
    s = Math.sin(s) * 10000;
    return s - Math.floor(s);
  };
  
  const colorSet = HAUSA_PATTERNS.colors[Math.floor(rand() * HAUSA_PATTERNS.colors.length)];
  const bgColor = colorSet[Math.floor(rand() * colorSet.length)];
  
  let svgElements = '';
  
  const layers = 3 + Math.floor(rand() * 3);
  for (let layer = 0; layer < layers; layer++) {
    const availableMotifs = motifsToUse.length > 0 ? motifsToUse : HAUSA_PATTERNS.motifs;
    const motif = availableMotifs[Math.floor(rand() * availableMotifs.length)];
    const color = colorSet[Math.floor(rand() * colorSet.length)];
    const alpha = 0.3 + rand() * 0.5;
    const lineWidth = 2 + rand() * 6;
    const isFill = rand() > 0.5;
    
    const count = Math.floor((15 + Math.floor(rand() * 25)) * density);
    
    for (let i = 0; i < count; i++) {
      const x = rand() * width;
      const y = rand() * height;
      const size = (width / 10) + rand() * (width / 5);
      const rotation = rand() * 360;
      
      let element = '';
      const style = isFill 
        ? `fill="${color}"` 
        : `stroke="${color}" stroke-width="${lineWidth}" fill="none"`;

      switch (motif) {
        case 'zigzag':
          let zigzagPath = `M ${-size/2} ${size/4} `;
          for (let j = 0; j <= 8; j++) {
            zigzagPath += `L ${-size/2 + j * size / 8} ${size/4 - (j % 2) * size / 2} `;
          }
          element = `<path d="${zigzagPath}" stroke="${color}" stroke-width="${lineWidth}" fill="none" />`;
          break;
        case 'diamonds':
          element = `<path d="M 0 ${-size/2} L ${size/2} 0 L 0 ${size/2} L ${-size/2} 0 Z" ${style} />`;
          break;
        case 'triangles':
          element = `<path d="M 0 ${-size/2} L ${size/2} ${size/2} L ${-size/2} ${size/2} Z" ${style} />`;
          break;
        case 'circles':
          element = `<circle cx="0" cy="0" r="${size/2}" ${style} />`;
          break;
        case 'waves':
          element = `<path d="M ${-size/2} 0 Q ${-size/4} ${-size/4}, 0 0 T ${size/2} 0" stroke="${color}" stroke-width="${lineWidth}" fill="none" />`;
          break;
        case 'crescents':
          const r1 = size / 2;
          const r2 = size / 2.2;
          const offset = size / 6;
          element = `<path d="M ${-r1} 0 A ${r1} ${r1} 0 1 1 ${r1} 0 A ${r2} ${r2} 0 1 0 ${-r1} 0 Z" transform="translate(${offset}, 0)" fill="${color}" fill-rule="evenodd" />`;
          break;
      }
      
      svgElements += `<g transform="translate(${x}, ${y}) rotate(${rotation})" opacity="${alpha}">${element}</g>\n`;
    }
  }

  for (let i = 0; i < 30; i++) {
    const scribbleColor = colorSet[Math.floor(rand() * colorSet.length)];
    const startX = rand() * width;
    const startY = rand() * height;
    let pathData = `M ${startX} ${startY} `;
    for (let j = 0; j < 5; j++) {
      const nextX = startX + (rand() - 0.5) * 100;
      const nextY = startY + (rand() - 0.5) * 100;
      pathData += `L ${nextX} ${nextY} `;
    }
    svgElements += `<path d="${pathData}" stroke="${scribbleColor}" stroke-width="1.5" fill="none" opacity="0.4" />\n`;
  }
  
  return `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg" style="isolation: isolate">
    <rect width="100%" height="100%" fill="${bgColor}" />
    ${svgElements}
  </svg>`;
};
