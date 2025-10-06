import { Injectable } from '@angular/core';
import { CubeState, Color, COLORS, SolverAlgorithm } from '../models/cube.model';

export interface ValidationResult {
  isValid: boolean;
  message: string;
}

@Injectable({
  providedIn: 'root',
})
export class SolverService {
  validate(state: CubeState): ValidationResult {
    const size = state.U.length;
    const requiredCount = size * size;
    const counts: Record<Color, number> = { W: 0, Y: 0, B: 0, G: 0, R: 0, O: 0 };
    
    for (const face of Object.values(state)) {
      for (const row of face) {
        for (const color of row) {
          counts[color]++;
        }
      }
    }

    const invalidColors = COLORS.filter(color => counts[color] !== requiredCount);
    if (invalidColors.length > 0) {
      return {
        isValid: false,
        message: `Invalid ${size}x${size} cube. Each color must have ${requiredCount} stickers. Check: ${invalidColors.join(', ')}`,
      };
    }
    
    // Add more validation logic here for a real solver
    return { isValid: true, message: 'Cube state is valid.' };
  }

  solve(state: CubeState, algorithm: SolverAlgorithm): string[] {
    const validation = this.validate(state);
    if (!validation.isValid) {
      throw new Error(validation.message);
    }
    const size = state.U.length;
    
    // Placeholder solution based on algorithm
    switch (algorithm) {
      case 'kociemba':
        return [
          `// Solving ${size}x${size} with Kociemba's (mock)`,
          "F", "R", "U'", "R'", "U'", "R", "U", "R'", "F'",
          "R", "U", "R'", "U'", "R'", "F", "R", "F'"
        ];
      case 'cfop':
        return [
          `// Step 1: ${size}x${size} White Cross (mock)`,
          "D", "R'", "F'", "D", "R2"
        ];
      default:
        return ["Unknown algorithm"];
    }
  }
}