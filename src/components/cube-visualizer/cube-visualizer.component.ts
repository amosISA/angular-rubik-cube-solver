
import { Component, ChangeDetectionStrategy, input, effect, signal, ElementRef, viewChild, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CubeState, COLOR_MAP, FaceName, FACES } from '../../models/cube.model';

@Component({
  selector: 'app-cube-visualizer',
  templateUrl: './cube-visualizer.component.html',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  styles: [`
    :host {
      --sticker-size: 50px;
      --sticker-gap: 4px;
      --face-size: calc(var(--cube-size) * var(--sticker-size) + (var(--cube-size) - 1) * var(--sticker-gap));
      --translate-z: calc(var(--face-size) / 2);
    }
    .cube-container {
      perspective: 1500px;
    }
    .cube {
      transform-style: preserve-3d;
      transition: transform 0.4s ease-out;
      width: var(--face-size);
      height: var(--face-size);
    }
    .face {
      transform-style: preserve-3d;
      backface-visibility: hidden;
      width: var(--face-size);
      height: var(--face-size);
      gap: var(--sticker-gap);
      padding: var(--sticker-gap);
    }
    .sticker {
      width: var(--sticker-size);
      height: var(--sticker-size);
    }
  `]
})
export class CubeVisualizerComponent {
  state = input.required<CubeState>();
  
  cube = viewChild<ElementRef<HTMLDivElement>>('cube');
  private elementRef = inject(ElementRef);

  cubeSize = computed(() => this.state()?.U?.length ?? 3);
  
  faces = FACES;
  colorMap = COLOR_MAP;
  
  rotationX = signal(-30);
  rotationY = signal(-45);
  
  private isDragging = false;
  private previousX = 0;
  private previousY = 0;
  
  constructor() {
    effect(() => {
      const cubeEl = this.cube()?.nativeElement;
      if (cubeEl) {
        cubeEl.style.transform = `rotateX(${this.rotationX()}deg) rotateY(${this.rotationY()}deg)`;
      }
    });

    effect(() => {
      const size = this.cubeSize();
      const host = this.elementRef.nativeElement;
      if (host) {
        let stickerSize;
        // Dynamically adjust sticker size for a clean look on larger cubes
        switch (size) {
            case 2:
            case 3:
            case 4:
                stickerSize = 40;
                break;
            case 5:
                stickerSize = 32;
                break;
            case 6:
                stickerSize = 26;
                break;
            case 7:
                stickerSize = 22;
                break;
            case 8:
                stickerSize = 20;
                break;
            case 9:
                stickerSize = 18;
                break;
            case 10:
                stickerSize = 16;
                break;
            default:
                stickerSize = 20;
        }
        
        const stickerGap = size > 5 ? 2 : 3;
        
        host.style.setProperty('--cube-size', `${size}`);
        host.style.setProperty('--sticker-size', `${stickerSize}px`);
        host.style.setProperty('--sticker-gap', `${stickerGap}px`);
      }
    });
  }

  getFaceTransform(face: FaceName): string {
    switch (face) {
      case 'F': return `translateZ(var(--translate-z))`;
      case 'B': return `rotateY(180deg) translateZ(var(--translate-z))`;
      case 'U': return `rotateX(90deg) translateZ(var(--translate-z))`;
      case 'D': return `rotateX(-90deg) translateZ(var(--translate-z))`;
      case 'L': return `rotateY(-90deg) translateZ(var(--translate-z))`;
      case 'R': return `rotateY(90deg) translateZ(var(--translate-z))`;
      default: return '';
    }
  }

  getGridTemplate(size: number): string {
    return `repeat(${size}, minmax(0, 1fr))`;
  }

  onMouseDown(event: MouseEvent) {
    this.isDragging = true;
    this.previousX = event.clientX;
    this.previousY = event.clientY;
    event.preventDefault();
  }

  onMouseMove(event: MouseEvent) {
    if (!this.isDragging) return;
    const deltaX = event.clientX - this.previousX;
    const deltaY = event.clientY - this.previousY;
    
    this.rotationY.update(y => y + deltaX * 0.5);
    this.rotationX.update(x => x - deltaY * 0.5);
    
    this.previousX = event.clientX;
    this.previousY = event.clientY;
  }

  onMouseUp() {
    this.isDragging = false;
  }
  
  onMouseLeave() {
    this.isDragging = false;
  }
}
