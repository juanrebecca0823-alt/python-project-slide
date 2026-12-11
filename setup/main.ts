import { defineAppSetup } from '@slidev/types';
import { withBase } from './asset';

export default defineAppSetup(({ app }) => {
  app.config.globalProperties.$asset = withBase;
});
