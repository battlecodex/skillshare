import type { DiffLine } from './instructionsView';

/** One line of a file diff. The sign keeps its column on the left; prose takes its own direction, code does not. */
export default function DiffText({ line, prose = true }: { line: DiffLine; prose?: boolean }) {
  return (
    <span className={line.kind === 'same' ? 'block' : line.kind}>
      {line.kind === 'add' ? '+ ' : line.kind === 'del' ? '− ' : '  '}
      <bdi dir={prose ? 'auto' : 'ltr'}>{line.text || ' '}</bdi>
    </span>
  );
}
