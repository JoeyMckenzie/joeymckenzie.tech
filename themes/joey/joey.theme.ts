// The joey theme. `astryx experimental theme editor` wrote this file once and never changes it again.
// The checked settings live in joey.settings.json and the generated joey.settings.ts;
// change them with `astryx experimental theme editor set joey ...`. Add your own changes below: they win over the settings.
import {defineTheme} from '@astryxdesign/core/theme';
import {joeySettings} from './joey.settings';

export const joeyTheme = defineTheme({
  extends: joeySettings,
  name: 'joey',
});
