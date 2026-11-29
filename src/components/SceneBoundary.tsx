import { Component, type ReactNode } from 'react';
import { experience } from '../state/experience';

/** If the 3D scene or one of its assets fails, switch to the 2D tour. */
export class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error) {
    console.warn('3D scene unavailable:', error.message);
    experience.set({ failed: true });
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}
