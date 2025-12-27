
export interface PortfolioImage {
  id: string;
  url: string;
  prompt: string;
  title: string;
  description: string;
  category: 'Nature' | 'Portrait' | 'Architecture' | 'Stillness';
}

export enum AnimationState {
  IDLE = 'idle',
  LOADING = 'loading',
  READY = 'ready'
}
