import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CubeStateService } from './services/cube-state.service';
import { SolverService, ValidationResult } from './services/solver.service';
import { ManualEntryComponent } from './components/manual-entry/manual-entry.component';
import { CubeVisualizerComponent } from './components/cube-visualizer/cube-visualizer.component';
import { PhotoUploadComponent } from './components/photo-upload/photo-upload.component';
import { CameraCaptureComponent } from './components/camera-capture/camera-capture.component';
import { SolverAlgorithm, CubeSize } from './models/cube.model';

type Tab = 'manual' | 'photo' | 'camera';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule, 
    ManualEntryComponent, 
    CubeVisualizerComponent,
    PhotoUploadComponent,
    CameraCaptureComponent,
  ],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  private cubeStateService = inject(CubeStateService);
  private solverService = inject(SolverService);

  cubeState = this.cubeStateService.cubeState.asReadonly();
  cubeSize = this.cubeStateService.cubeSize.asReadonly();
  
  solution = signal<string[] | null>(null);
  validationResult = signal<ValidationResult | null>(null);
  isSolving = signal(false);

  // State for tabs and settings
  activeTab = signal<Tab>('manual');
  
  availableAlgorithms: { id: SolverAlgorithm; name: string }[] = [
    { id: 'kociemba', name: "Kociemba's Algorithm" },
    { id: 'cfop', name: 'CFOP Method (Cross)' },
  ];
  selectedAlgorithm = signal<SolverAlgorithm>('kociemba');

  availableSizes: { id: CubeSize; name: string }[] = [
    { id: 2, name: '2x2' },
    { id: 3, name: '3x3' },
    { id: 4, name: '4x4' },
    { id: 5, name: '5x5' },
    { id: 6, name: '6x6' },
    { id: 7, name: '7x7' },
    { id: 8, name: '8x8' },
    { id: 9, name: '9x9' },
    { id: 10, name: '10x10' },
  ];

  selectTab(tab: Tab): void {
    this.activeTab.set(tab);
    this.resetSolution();
  }

  onAlgorithmChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    this.selectedAlgorithm.set(selectElement.value as SolverAlgorithm);
  }
  
  onSizeChange(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    const newSize = parseInt(selectElement.value, 10) as CubeSize;
    this.cubeStateService.setCubeSize(newSize);
    this.resetSolution();
  }

  solveCube(): void {
    this.isSolving.set(true);
    this.solution.set(null);
    
    const currentState = this.cubeState();
    const validation = this.solverService.validate(currentState);
    this.validationResult.set(validation);

    if (validation.isValid) {
      setTimeout(() => {
        try {
          const solutionSteps = this.solverService.solve(currentState, this.selectedAlgorithm());
          this.solution.set(solutionSteps);
        } catch (e: any) {
          this.validationResult.set({ isValid: false, message: e.message });
        } finally {
          this.isSolving.set(false);
        }
      }, 500);
    } else {
      this.isSolving.set(false);
    }
  }

  resetCubeState(): void {
    this.cubeStateService.resetState();
    this.resetSolution();
  }

  resetSolution(): void {
    this.solution.set(null);
    this.validationResult.set(null);
    this.isSolving.set(false);
  }
}
