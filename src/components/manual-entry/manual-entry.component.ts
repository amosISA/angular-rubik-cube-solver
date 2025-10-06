
import { Component, ChangeDetectionStrategy, signal, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CubeStateService } from '../../services/cube-state.service';
import { Color, COLORS, FaceName, FACES, CubeState, COLOR_MAP, CubeSize } from '../../models/cube.model';

@Component({
  selector: 'app-manual-entry',
  templateUrl: './manual-entry.component.html',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ManualEntryComponent {
  cubeStateService = inject(CubeStateService);
  cubeState = this.cubeStateService.cubeState.asReadonly();
  cubeSize = this.cubeStateService.cubeSize.asReadonly();
  
  selectedColor = signal<Color>('W');
  colors = COLORS;
  faces = FACES;
  colorMap = COLOR_MAP;

  isOddSizedCube = computed(() => this.cubeSize() % 2 !== 0);

  getFaceGrid(faceName: FaceName) {
    // This layout is for 3x3, might need adjustment for larger cubes in a real app
    switch(faceName) {
      case 'U': return 'col-start-2';
      case 'L': return 'row-start-2';
      case 'F': return 'row-start-2 col-start-2';
      case 'R': return 'row-start-2 col-start-3';
      case 'B': return 'row-start-2 col-start-4';
      case 'D': return 'row-start-3 col-start-2';
      default: return '';
    }
  }

  selectColor(color: Color): void {
    this.selectedColor.set(color);
  }

  setStickerColor(face: FaceName, row: number, col: number): void {
    if (this.isCenter(row, col)) return;
    this.cubeStateService.updateStickerColor(face, row, col, this.selectedColor());
  }

  isCenter(row: number, col: number): boolean {
    if (!this.isOddSizedCube()) {
      return false; // Even-sized cubes have no fixed center
    }
    const centerIndex = Math.floor(this.cubeSize() / 2);
    return row === centerIndex && col === centerIndex;
  }

  getGridTemplate(size: CubeSize): string {
    return `repeat(${size}, minmax(0, 1fr))`;
  }
}