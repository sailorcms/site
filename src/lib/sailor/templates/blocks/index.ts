import { heroBlock } from './hero';
import { richTextBlock } from './richText';
import { featuresBlock } from './features';
import { galleryBlock } from './gallery';
import { mediaTextBlock } from './mediaText';
import { latestPostsBlock } from './latestPosts';
import { introBlock } from './intro';
import { screenshotBlock } from './screenshot';
import { stepsBlock } from './steps';
import { highlightBlock } from './highlight';
import { commandsBlock } from './commands';
import { callToActionBlock } from './callToAction';
import { showcaseBlock } from './showcase';
import { contactFormBlock } from './contactForm';

/**
 * Block Definitions
 *
 * Blocks are reusable content components used within collections.
 */
export const blockDefinitions = {
	hero: heroBlock,
	features: featuresBlock,
	gallery: galleryBlock,
	rich_text: richTextBlock,
	media_text: mediaTextBlock,
	latest_posts: latestPostsBlock,
	intro: introBlock,
	screenshot: screenshotBlock,
	steps: stepsBlock,
	highlight: highlightBlock,
	commands: commandsBlock,
	call_to_action: callToActionBlock,
	showcase: showcaseBlock,
	contact_form: contactFormBlock
};
