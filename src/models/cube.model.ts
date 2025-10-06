export type Color = 'W' | 'Y' | 'B' | 'G' | 'R' | 'O';
export const COLORS: Color[] = ['W', 'Y', 'B', 'G', 'R', 'O'];
export const COLOR_MAP: Record<Color, string> = {
  W: 'bg-white',
  Y: 'bg-yellow-400',
  B: 'bg-blue-600',
  G: 'bg-green-600',
  R: 'bg-red-600',
  O: 'bg-orange-500',
};

export type FaceName = 'U' | 'D' | 'L' | 'R' | 'F' | 'B';
export const FACES: FaceName[] = ['U', 'D', 'L', 'R', 'F', 'B'];

export type FaceState = Color[][];
export type CubeState = Record<FaceName, FaceState>;

export type SolverAlgorithm = 'kociemba' | 'cfop';
export type CubeSize = 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

const FACE_COLORS: Record<FaceName, Color> = {
  U: 'W', D: 'Y', L: 'O', R: 'R', F: 'G', B: 'B'
};

export const getInitialSolvedState = (size: CubeSize): CubeState => {
  const faces = {} as CubeState;
  for (const faceName of FACES) {
    const color = FACE_COLORS[faceName];
    faces[faceName] = Array(size).fill(0).map(() => Array(size).fill(color));
  }
  return faces;
};
