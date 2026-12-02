import { useEffect, useLayoutEffect, useRef } from 'react';
import { createApp, h, shallowReactive, type App } from 'vue';
import InfiniteGrid from './infinite-grid/InfiniteGrid.vue';
import type { CardData, TileClickEventDetail } from './infinite-grid/types';

interface Props {
  cards: CardData[];
  paused: boolean;
  onSelect: (card: CardData) => void;
  onReady: () => void;
  onUnavailable: () => void;
}
const options = {
  gridCols: 3, gridRows: 3, gridGap: 0.2, tileSize: 4.4, baseCameraZ: 8.5,
  enablePostProcessing: false,
  postProcessParams: { distortionIntensity: -0.035, vignetteOffset: 0.8, vignetteDarkness: 0.65 },
};

export default function InspiraInfiniteGrid(props: Props) {
  const host = useRef<HTMLDivElement>(null);
  const callbacks = useRef(props);
  const state = useRef(shallowReactive({ cards: props.cards, paused: props.paused }));
  useLayoutEffect(() => {
    callbacks.current = props;
    Object.assign(state.current, { cards: props.cards, paused: props.paused });
  }, [props]);
  useEffect(() => {
    let app: App | undefined;
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled || !host.current) return;
      app = createApp({ render: () => h(InfiniteGrid, {
        cardData: state.current.cards, options, paused: state.current.paused,
        onTilesLoaded: () => callbacks.current.onReady(),
        onTileClicked: (detail: TileClickEventDetail) => callbacks.current.onSelect(detail.cardData),
        onUnavailable: () => callbacks.current.onUnavailable(),
      }) });
      app.config.errorHandler = () => callbacks.current.onUnavailable();
      app.mount(host.current);
    });
    return () => { cancelled = true; app?.unmount(); };
  }, []);
  return <div className="og-native-grid" ref={host} aria-hidden="true" />;
}
