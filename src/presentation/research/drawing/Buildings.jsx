/** The row of buildings behind the street. */
import { PALE, PAPER } from "./palette.js";

const WINDOW_SIZE = 16;

const BUILDINGS = [
  { x: 10, y: 196, w: 128, h: 214, cols: 3, rows: 4 },
  { x: 146, y: 120, w: 104, h: 290, cols: 2, rows: 6 },
  { x: 258, y: 168, w: 150, h: 242, cols: 4, rows: 5 },
  { x: 416, y: 84, w: 112, h: 326, cols: 3, rows: 7 },
  { x: 536, y: 152, w: 174, h: 258, cols: 4, rows: 5 },
];

const Building = ({ x, y, w, h, cols, rows }) => {
  const gap = (w - cols * WINDOW_SIZE) / (cols + 1);

  return (
    <>
      <rect x={x} y={y} width={w} height={h} fill={PAPER} />
      {Array.from({ length: cols * rows }, (_, index) => (
        <rect
          key={index}
          x={x + gap + (index % cols) * (WINDOW_SIZE + gap)}
          y={y + 20 + Math.floor(index / cols) * 38}
          width={WINDOW_SIZE}
          height={22}
          fill={PALE}
        />
      ))}
    </>
  );
};

const Buildings = () => BUILDINGS.map((building) => <Building key={building.x} {...building} />);

export default Buildings;
