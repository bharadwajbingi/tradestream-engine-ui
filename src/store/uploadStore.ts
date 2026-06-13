import { create } from 'zustand';

interface UploadState {
  isUploading: boolean;
  progress: number;
  filename: string | null;
  error: string | null;
  startUpload: (filename: string) => void;
  setProgress: (progress: number) => void;
  completeUpload: () => void;
  failUpload: (error: string) => void;
  reset: () => void;
}

export const useUploadStore = create<UploadState>((set) => ({
  isUploading: false,
  progress: 0,
  filename: null,
  error: null,

  startUpload: (filename: string) => set({ isUploading: true, progress: 0, filename, error: null }),
  setProgress: (progress: number) => set({ progress }),
  completeUpload: () => set({ isUploading: false, progress: 100, filename: null, error: null }),
  failUpload: (error: string) => set({ isUploading: false, progress: 0, error }),
  reset: () => set({ isUploading: false, progress: 0, filename: null, error: null }),
}));
