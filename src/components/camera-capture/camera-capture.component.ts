import { Component, ChangeDetectionStrategy, signal, inject, viewChild, ElementRef, OnDestroy, OnInit, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FACES, FaceName } from '../../models/cube.model';
import { ImageProcessingService } from '../../services/image-processing.service';

@Component({
  selector: 'app-camera-capture',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './camera-capture.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CameraCaptureComponent implements OnInit, OnDestroy {
  private imageProcessingService = inject(ImageProcessingService);
  
  videoEl = viewChild<ElementRef<HTMLVideoElement>>('video');
  canvasEl = viewChild<ElementRef<HTMLCanvasElement>>('canvas');

  cameraError = signal<string | null>(null);
  cameraStream: MediaStream | null = null;

  faces = FACES;
  capturedImages = signal<Record<FaceName, string | null>>({ U: null, D: null, L: null, R: null, F: null, B: null });
  currentFaceIndex = signal(0);
  currentFace = computed(() => this.faces[this.currentFaceIndex()]);

  isProcessing = signal(false);
  processingStatus = signal('');

  allFacesCaptured = computed(() => {
    return this.faces.every(face => this.capturedImages()[face] !== null);
  });

  async ngOnInit() {
    await this.setupCamera();
  }

  ngOnDestroy() {
    this.stopCamera();
  }

  async setupCamera() {
    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        this.cameraStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
        const video = this.videoEl()?.nativeElement;
        if (video) {
          video.srcObject = this.cameraStream;
        }
      } else {
        this.cameraError.set('Camera not supported by this browser.');
      }
    } catch (err) {
      console.error(err);
      this.cameraError.set('Could not access camera. Please check permissions.');
    }
  }

  stopCamera() {
    this.cameraStream?.getTracks().forEach(track => track.stop());
  }
  
  captureFace(): void {
    const video = this.videoEl()?.nativeElement;
    const canvas = this.canvasEl()?.nativeElement;
    if (video && canvas) {
      const context = canvas.getContext('2d');
      if (context) {
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;
        context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
        const dataUrl = canvas.toDataURL('image/png');
        this.capturedImages.update(images => ({
          ...images,
          [this.currentFace()]: dataUrl,
        }));
        
        if (this.currentFaceIndex() < this.faces.length - 1) {
            this.currentFaceIndex.update(i => i + 1);
        }
      }
    }
  }

  selectFaceToRecapture(index: number) {
      this.currentFaceIndex.set(index);
  }

  async processCaptures(): Promise<void> {
    if (!this.allFacesCaptured()) return;
    
    this.isProcessing.set(true);
    this.processingStatus.set('Processing captures...');
    const result = await this.imageProcessingService.processAndSetState();
    this.processingStatus.set(result.message);
    this.isProcessing.set(false);
    this.stopCamera();
  }
}
