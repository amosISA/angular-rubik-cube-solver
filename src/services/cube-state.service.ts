
import { Injectable, signal, effect, computed } from '@angular/core';
import { CubeState, Color, FaceName, getInitialSolvedState, CubeSize, COLORS } from '../models/cube.model';

@Injectable({
  providedIn: 'root',
})
export class CubeStateService {
  readonly cubeSize = signal<CubeSize>(3);
  readonly cubeState = signal<CubeState>(getInitialSolvedState(this.cubeSize()));

  constructor() {
    // Regenerate cube state when size changes
    effect(() => {
      const newSize = this.cubeSize();
      this.cubeState.set(getInitialSolvedState(newSize));
    });
  }

  setCubeSize(size: CubeSize) {
    if (this.cubeSize() !== size) {
      this.cubeSize.set(size);
    }
  }

  updateStickerColor(face: FaceName, row: number, col: number, color: Color) {
    this.cubeState.update(currentCubeState => {
      const newFaceState = currentCubeState[face].map(r => [...r]);
      newFaceState[row][col] = color;
      return {
        ...currentCubeState,
        [face]: newFaceState,
      };
    });
  }

  // Used to simulate a successful scan from photo/camera
  scrambleState() {
    this.cubeState.update(currentCubeState => {
      const newState = { ...currentCubeState };
      const size = this.cubeSize();
      for (const face of Object.keys(newState) as FaceName[]) {
        const newFaceState = newState[face].map(r => [...r]);
        for (let r = 0; r < size; r++) {
          for (let c = 0; c < size; c++) {
            // A simple random scramble, not a valid one, for demonstration
            newFaceState[r][c] = COLORS[Math.floor(Math.random() * COLORS.length)];
          }
        }
        newState[face] = newFaceState;
      }
      return newState;
    });
  }

  resetState() {
    this.cubeState.set(getInitialSolvedState(this.cubeSize()));
  }
}