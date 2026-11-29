import { content } from '../data/content';
import { createStore } from './store';

/** The package the visitor is interested in; used in the WhatsApp message. */
export const selection = createStore({
  packageId: content.packages[1]?.id ?? content.packages[0]!.id,
});
