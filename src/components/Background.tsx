import { Component, lazy, Suspense, useEffect, useState, type ReactNode } from 'react';

const Cosmic = lazy(() => import('./CosmicBackground'));

class SceneBoundary extends Component<{children: ReactNode}> {
  state = {failed:false};
  static getDerivedStateFromError() { return {failed:true}; }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function Background() {
  const [active,setActive] = useState(false);
  useEffect(() => {
    const media = matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)');
    let supported: boolean | undefined;
    function refresh() {
      if (!media.matches || document.hidden ||
          (navigator as Navigator & {connection?:{saveData:boolean}}).connection?.saveData) {
        setActive(false);
        return;
      }
      if (supported === undefined) {
        const gl = document.createElement('canvas').getContext('webgl2');
        supported = !!gl;
        gl?.getExtension('WEBGL_lose_context')?.loseContext();
      }
      setActive(supported);
    }
    const timer = setTimeout(refresh,1200);
    media.addEventListener('change',refresh);
    document.addEventListener('visibilitychange',refresh);
    return () => {
      clearTimeout(timer);
      media.removeEventListener('change',refresh);
      document.removeEventListener('visibilitychange',refresh);
    };
  },[]);
  return <div className="sky" aria-hidden="true">
    {active && <SceneBoundary><Suspense fallback={null}><Cosmic /></Suspense></SceneBoundary>}
  </div>;
}
