import { reactBridge } from '@garfish/bridge-react';
import RootComponent from '@/components/RootComponent';
import Error from '@/components/Error';

export const provider = reactBridge({
    el: '#root',
    rootComponent: RootComponent,
    errorBoundary: () => <Error />,
});
