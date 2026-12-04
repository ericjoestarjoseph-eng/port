import { useMemo, useState } from 'react';
import { Circle, Minus, RotateCcw, Square, Trash2, Triangle } from 'lucide-react';

type ShapeType = 'circle' | 'rectangle' | 'line' | 'triangle';

interface CanvasObject {
  id: number;
  type: ShapeType;
  label: string;
  char: string;
  x: number;
  y: number;
  size: number;
}

const COLS = 36;
const ROWS = 16;

const INITIAL_OBJECTS: CanvasObject[] = [
  { id: 1, type: 'rectangle', label: 'Rectangle(2, 2, 14x8)', char: '#', x: 2, y: 2, size: 7 },
  { id: 2, type: 'circle', label: 'Circle(25, 7, r=5)', char: '*', x: 25, y: 7, size: 5 },
  { id: 3, type: 'line', label: 'Line(4, 13 -> 32, 13)', char: '-', x: 4, y: 13, size: 28 },
];

function createEmptyGrid(): string[][] {
  return Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => '·'));
}

function plot(grid: string[][], x: number, y: number, ch: string) {
  const rx = Math.round(x);
  const ry = Math.round(y);
  if (ry >= 0 && ry < ROWS && rx >= 0 && rx < COLS) {
    grid[ry][rx] = ch;
  }
}

function drawLine(grid: string[][], x0: number, y0: number, x1: number, y1: number, ch: string) {
  let cx = Math.round(x0);
  let cy = Math.round(y0);
  const tx = Math.round(x1);
  const ty = Math.round(y1);
  const dx = Math.abs(tx - cx);
  const dy = -Math.abs(ty - cy);
  const sx = cx < tx ? 1 : -1;
  const sy = cy < ty ? 1 : -1;
  let err = dx + dy;

  for (let step = 0; step < 120; step++) {
    plot(grid, cx, cy, ch);
    if (cx === tx && cy === ty) break;
    const e2 = 2 * err;
    if (e2 >= dy) {
      err += dy;
      cx += sx;
    }
    if (e2 <= dx) {
      err += dx;
      cy += sy;
    }
  }
}

function renderObjectsToGrid(objects: CanvasObject[]): string[] {
  const grid = createEmptyGrid();

  for (const obj of objects) {
    if (obj.type === 'rectangle') {
      const w = Math.max(6, obj.size * 2);
      const h = Math.max(4, obj.size);
      for (let x = obj.x; x <= obj.x + w; x++) {
        plot(grid, x, obj.y, obj.char);
        plot(grid, x, obj.y + h, obj.char);
      }
      for (let y = obj.y; y <= obj.y + h; y++) {
        plot(grid, obj.x, y, obj.char);
        plot(grid, obj.x + w, y, obj.char);
      }
    } else if (obj.type === 'circle') {
      const r = obj.size;
      for (let angle = 0; angle < 360; angle += 6) {
        const rad = (angle * Math.PI) / 180;
        const px = obj.x + Math.round(r * 1.45 * Math.cos(rad));
        const py = obj.y + Math.round(r * Math.sin(rad));
        plot(grid, px, py, obj.char);
      }
    } else if (obj.type === 'line') {
      drawLine(grid, obj.x, obj.y, obj.x + obj.size, Math.max(1, obj.y - Math.floor(obj.size / 4)), obj.char);
    } else if (obj.type === 'triangle') {
      const topX = obj.x;
      const topY = obj.y;
      const leftX = obj.x - obj.size;
      const rightX = obj.x + obj.size;
      const baseY = obj.y + obj.size;
      drawLine(grid, topX, topY, leftX, baseY, obj.char);
      drawLine(grid, topX, topY, rightX, baseY, obj.char);
      drawLine(grid, leftX, baseY, rightX, baseY, obj.char);
    }
  }

  return grid.map((row) => row.join(''));
}

interface AsciiGraphicsCanvasProps {
  compact?: boolean;
}

export default function AsciiGraphicsCanvas({ compact = false }: AsciiGraphicsCanvasProps) {
  const [objects, setObjects] = useState<CanvasObject[]>(INITIAL_OBJECTS);
  const [nextId, setNextId] = useState(4);

  const lines = useMemo(() => renderObjectsToGrid(objects), [objects]);

  const addShape = (type: ShapeType) => {
    const id = nextId;
    setNextId((prev) => prev + 1);

    const offset = ((id - 1) * 3) % 10;

    if (type === 'circle') {
      const cx = 10 + ((id * 5) % 18);
      const cy = 4 + ((id * 2) % 7);
      setObjects((prev) => [
        ...prev,
        { id, type, label: `Circle(${cx}, ${cy}, r=4)`, char: '*', x: cx, y: cy, size: 4 },
      ]);
    } else if (type === 'rectangle') {
      const rx = 3 + offset;
      const ry = 2 + (id % 6);
      setObjects((prev) => [
        ...prev,
        { id, type, label: `Rectangle(${rx}, ${ry}, 12x6)`, char: '#', x: rx, y: ry, size: 6 },
      ]);
    } else if (type === 'triangle') {
      const tx = 12 + ((id * 4) % 16);
      const ty = 2 + (id % 5);
      setObjects((prev) => [
        ...prev,
        { id, type, label: `Triangle(${tx}, ${ty}, h=6)`, char: '^', x: tx, y: ty, size: 6 },
      ]);
    } else {
      const lx = 3 + (id % 8);
      const ly = 12 - (id % 5);
      setObjects((prev) => [
        ...prev,
        { id, type, label: `Line(${lx}, ${ly})`, char: '/', x: lx, y: ly, size: 16 },
      ]);
    }
  };

  const deleteLast = () => {
    setObjects((prev) => prev.slice(0, -1));
  };

  const resetCanvas = () => {
    setObjects(INITIAL_OBJECTS);
    setNextId(4);
  };

  return (
    <div className="flex flex-col rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F1F5F9] pb-4">
        <div>
          <p className="text-xs font-medium text-[#64748B]">
            Interactive Simulation · C 2D Character Array
          </p>
          <h3 className="font-display text-base font-semibold text-[#0F172A]">
            char canvas[{ROWS}][{COLS}]
          </h3>
        </div>

        <span className="font-mono text-xs text-[#475569] tabular-nums">
          {objects.length} {objects.length === 1 ? 'object' : 'objects'} active
        </span>
      </div>

      <div className="mt-4 overflow-x-auto rounded-xl border border-[#E2E8F0] bg-[#0F172A] p-3.5 sm:p-4">
        <pre
          aria-label="Interactive 2D character array canvas"
          className={`font-mono leading-[1.32] tracking-[0.14em] text-[#E2E8F0] select-none ${
            compact ? 'text-[10.5px] sm:text-xs' : 'text-[11px] sm:text-[13px]'
          }`}
        >
          {lines.map((line, idx) => (
            <div key={idx} className="whitespace-pre">
              <span className="mr-3 inline-block w-4 text-right text-[#64748B] tabular-nums">
                {String(idx).padStart(2, '0')}
              </span>
              <span>{line}</span>
            </div>
          ))}
        </pre>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => addShape('circle')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0F172A] transition-colors duration-150 hover:border-[#2563EB] hover:text-[#2563EB] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <Circle className="h-3.5 w-3.5" />
            Add Circle
          </button>
          <button
            type="button"
            onClick={() => addShape('rectangle')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0F172A] transition-colors duration-150 hover:border-[#2563EB] hover:text-[#2563EB] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <Square className="h-3.5 w-3.5" />
            Add Rect
          </button>
          <button
            type="button"
            onClick={() => addShape('triangle')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0F172A] transition-colors duration-150 hover:border-[#2563EB] hover:text-[#2563EB] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <Triangle className="h-3.5 w-3.5" />
            Add Triangle
          </button>
          <button
            type="button"
            onClick={() => addShape('line')}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-xs font-medium text-[#0F172A] transition-colors duration-150 hover:border-[#2563EB] hover:text-[#2563EB] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <Minus className="h-3.5 w-3.5" />
            Add Line
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={deleteLast}
            disabled={objects.length === 0}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-[#475569] transition-colors duration-150 hover:bg-[#F1F5F9] hover:text-[#0F172A] disabled:opacity-40 disabled:cursor-not-allowed whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Undo
          </button>
          <button
            type="button"
            onClick={resetCanvas}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-[#475569] transition-colors duration-150 hover:bg-[#F1F5F9] hover:text-[#0F172A] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset
          </button>
        </div>
      </div>

      {!compact && (
        <div className="mt-4 border-t border-[#F1F5F9] pt-3">
          <p className="text-xs font-medium text-[#64748B]">Active Object Queue</p>
          {objects.length === 0 ? (
            <p className="mt-1 text-xs text-[#64748B]">
              Canvas buffer cleared. Select a shape primitive above to draw.
            </p>
          ) : (
            <p className="mt-1 font-mono text-xs text-[#334155] truncate">
              {objects.map((o) => o.label).join(' · ')}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
