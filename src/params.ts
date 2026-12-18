import { defineParams } from '@sveltejs/kit/params';
// Client-safe: `sailorcms/utils/data` would pull the database into the browser bundle
import { defaultLangParamMatcher } from 'sailorcms/utils/i18n';

// `[[lang=lang]]` accepts `no` and refuses `en`, so English pages only live at the root
export const params = defineParams({ lang: defaultLangParamMatcher });
