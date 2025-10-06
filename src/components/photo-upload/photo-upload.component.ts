import { Component, ChangeDetectionStrategy, signal, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FACES, FaceName } from '../../models/cube.model';
import { ImageProcessingService } from '../../services/image-processing.service';

@Component({
  selector: 'app-photo-upload',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './photo-upload.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PhotoUploadComponent {
  private imageProcessingService = inject(ImageProcessingService);
  
  faces = FACES;
  faceImages = signal<Record<FaceName, string | null>>({ U: null, D: null, L: null, R: null, F: null, B: null });
  
  isProcessing = signal(false);
  processingStatus = signal('');
  
  allFacesUploaded = computed(() => {
    return this.faces.every(face => this.faceImages()[face] !== null);
  });

  onFileSelected(event: Event, faceName: FaceName): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      if (file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
          this.faceImages.update(images => ({
            ...images,
            [faceName]: e.target?.result as string,
          }));
        };
        reader.readAsDataURL(file);
      }
    }
  }
  
  removeImage(faceName: FaceName): void {
    this.faceImages.update(images => ({
      ...images,
      [faceName]: null,
    }));
  }
  
  async processImages(): Promise<void> {
    if (!this.allFacesUploaded()) return;
    
    this.isProcessing.set(true);
    this.processingStatus.set('Processing images...');
    const result = await this.imageProcessingService.processAndSetState();
    this.processingStatus.set(result.message);
    this.isProcessing.set(false);
  }
}
