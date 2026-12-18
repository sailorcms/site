/**
 * The icons a showcase stop can pick (its "Icon" setting), by the value the
 * template stores. Only these are bundled, not the whole icon set.
 */
import Blocks from '@lucide/svelte/icons/blocks';
import Bot from '@lucide/svelte/icons/bot';
import Braces from '@lucide/svelte/icons/braces';
import Code from '@lucide/svelte/icons/code';
import Crop from '@lucide/svelte/icons/crop';
import FileText from '@lucide/svelte/icons/file-text';
import Globe from '@lucide/svelte/icons/globe';
import History from '@lucide/svelte/icons/history';
import Images from '@lucide/svelte/icons/images';
import Inbox from '@lucide/svelte/icons/inbox';
import Languages from '@lucide/svelte/icons/languages';
import LayoutDashboard from '@lucide/svelte/icons/layout-dashboard';
import MousePointerClick from '@lucide/svelte/icons/mouse-pointer-click';
import Search from '@lucide/svelte/icons/search';
import Settings from '@lucide/svelte/icons/settings';
import ShieldCheck from '@lucide/svelte/icons/shield-check';
import Sparkles from '@lucide/svelte/icons/sparkles';
import SquarePen from '@lucide/svelte/icons/square-pen';
import Users from '@lucide/svelte/icons/users';

export const stopIcons = {
	dashboard: LayoutDashboard,
	pages: FileText,
	edit: SquarePen,
	click: MousePointerClick,
	images: Images,
	crop: Crop,
	history: History,
	search: Search,
	languages: Languages,
	globe: Globe,
	assistant: Sparkles,
	bot: Bot,
	users: Users,
	access: ShieldCheck,
	inbox: Inbox,
	settings: Settings,
	code: Code,
	blocks: Blocks,
	braces: Braces
};
