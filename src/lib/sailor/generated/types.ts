// Auto-generated types for Sailor CMS — do not edit manually.
//
// Naming rule: row types (collection / global) are singular and derived
// from the slug — `posts` → `Post`, `categories` → `CategoryGlobal`. Block
// types preserve the slug since a block often contains many of the named
// thing — `features` → `FeaturesBlock` (one block listing many features).
// Globals are suffixed `Global` and blocks `Block` so cross-kind slug
// collisions can't happen and sailor's built-in `Settings` stays distinct.
// Set `typeName: '…'` on a template definition to override the auto-derived name.

// Collection Types
export interface Post {
  id: string;
  created_at: Date;
  updated_at: Date;
  title: string;
  slug: string;
  status: 'draft' | 'published' | 'private' | 'archived';
  author?: string;
  sort?: number;
  parent_id?: string;
  last_modified_by?: string;
  meta_title?: string;
  meta_description?: string;
  og_title?: string;
  og_description?: string;
  og_image?: FileValue | null;
  canonical_url?: string;
  noindex?: boolean;
  content?: string;
  excerpt?: string;
  featured_image?: FileValue | null;
  tags?: Tag[];
}

export interface Page {
  id: string;
  created_at: Date;
  updated_at: Date;
  title: string;
  slug: string;
  status: 'draft' | 'published' | 'private' | 'archived';
  author?: string;
  sort?: number;
  parent_id?: string;
  last_modified_by?: string;
  meta_title?: string;
  meta_description?: string;
  og_title?: string;
  og_description?: string;
  og_image?: FileValue | null;
  canonical_url?: string;
  noindex?: boolean;
  content?: string;
  featured_image?: FileValue | null;
  excerpt?: string;
  tags?: Tag[];
}

// Global Types
export interface FaqGlobal {
  id: string;
  created_at: Date;
  updated_at: Date;
  title: string;
  slug: string;
  status: 'draft' | 'published';
  author?: string;
  sort?: number;
  parent_id?: string;
  last_modified_by?: string;
  answer: string;
  tags?: Tag[];
  featured?: boolean;
}

export interface MenuGlobal {
  id: string;
  created_at: Date;
  updated_at: Date;
  title: string;
  slug: string;
  status: 'draft' | 'published';
  author?: string;
  sort?: number;
  parent_id?: string;
  last_modified_by?: string;
  text?: string;
  small_print?: string;
  items?: { id: string; label: string; url: string; target?: '_self' | '_blank' }[];
}

export interface DetailGlobal {
  id: string;
  created_at: Date;
  updated_at: Date;
  last_modified_by?: string;
  email?: string;
  address?: string;
  socialMedia?: { id: string; title: string; url: string }[];
  footerText?: string;
}

export interface SubmissionGlobal {
  id: string;
  created_at: Date;
  updated_at: Date;
  title: string;
  slug: string;
  status: 'draft' | 'published' | 'private' | 'archived';
  author?: string;
  sort?: number;
  parent_id?: string;
  last_modified_by?: string;
  subject: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  inquiry_status?: 'new' | 'reviewed' | 'replied' | 'archived';
  message: string;
  source?: string;
  notes?: string;
}

// Block Types
export interface HeroBlock {
  blockType: 'hero';
  id: string;
  collection_id: string;
  group_id?: string | null;
  created_at: Date;
  updated_at: Date;
  title: string;
  sort: number;
  anchor?: string;
  audiences?: string;
  subtitle?: string;
  content?: string;
  background_image?: FileValue | null;
}

export interface FeaturesBlock {
  blockType: 'features';
  id: string;
  collection_id: string;
  group_id?: string | null;
  created_at: Date;
  updated_at: Date;
  title: string;
  sort: number;
  anchor?: string;
  audiences?: string;
  eyebrow?: string;
  subtitle?: string;
  features: { id: string; title: string; subtitle?: string; content: string; icon?: string; cta?: { id: string; title: string; link: string }[] }[];
}

export interface GalleryBlock {
  blockType: 'gallery';
  id: string;
  collection_id: string;
  group_id?: string | null;
  created_at: Date;
  updated_at: Date;
  title?: string;
  sort: number;
  anchor?: string;
  audiences?: string;
  images: FileValue[];
}

export interface RichTextBlock {
  blockType: 'rich_text';
  id: string;
  collection_id: string;
  group_id?: string | null;
  created_at: Date;
  updated_at: Date;
  title?: string;
  sort: number;
  anchor?: string;
  audiences?: string;
  content: string;
}

export interface MediaTextBlock {
  blockType: 'media_text';
  id: string;
  collection_id: string;
  group_id?: string | null;
  created_at: Date;
  updated_at: Date;
  title: string;
  sort: number;
  anchor?: string;
  audiences?: string;
  subtitle?: string;
  content?: string;
  image?: FileValue | null;
  image_position?: 'left' | 'right';
}

export interface LatestPostsBlock {
  blockType: 'latest_posts';
  id: string;
  collection_id: string;
  group_id?: string | null;
  created_at: Date;
  updated_at: Date;
  title?: string;
  sort: number;
  anchor?: string;
  audiences?: string;
  eyebrow?: string;
}

export interface IntroBlock {
  blockType: 'intro';
  id: string;
  collection_id: string;
  group_id?: string | null;
  created_at: Date;
  updated_at: Date;
  title: string;
  sort: number;
  anchor?: string;
  audiences?: string;
  eyebrow?: string;
  text?: string;
  primary_label?: string;
  primary_link?: string;
  secondary_label?: string;
  secondary_link?: string;
  commands?: string;
  note?: string;
}

export interface ScreenshotBlock {
  blockType: 'screenshot';
  id: string;
  collection_id: string;
  group_id?: string | null;
  created_at: Date;
  updated_at: Date;
  title?: string;
  sort: number;
  anchor?: string;
  audiences?: string;
  image: FileValue | null;
  image_dark?: FileValue | null;
  alt?: string;
  caption?: string;
}

export interface StepsBlock {
  blockType: 'steps';
  id: string;
  collection_id: string;
  group_id?: string | null;
  created_at: Date;
  updated_at: Date;
  title: string;
  sort: number;
  anchor?: string;
  audiences?: string;
  eyebrow?: string;
  steps?: { id: string; title: string; text?: string }[];
  samples?: { id: string; caption?: string; code: string }[];
}

export interface HighlightBlock {
  blockType: 'highlight';
  id: string;
  collection_id: string;
  group_id?: string | null;
  created_at: Date;
  updated_at: Date;
  title: string;
  sort: number;
  anchor?: string;
  audiences?: string;
  eyebrow?: string;
  text?: string;
  code?: string;
  link_label?: string;
  link?: string;
}

export interface CommandsBlock {
  blockType: 'commands';
  id: string;
  collection_id: string;
  group_id?: string | null;
  created_at: Date;
  updated_at: Date;
  title: string;
  sort: number;
  anchor?: string;
  audiences?: string;
  eyebrow?: string;
  text?: string;
  commands?: { id: string; command: string; description?: string }[];
  footnote?: string;
}

export interface CallToActionBlock {
  blockType: 'call_to_action';
  id: string;
  collection_id: string;
  group_id?: string | null;
  created_at: Date;
  updated_at: Date;
  title: string;
  sort: number;
  anchor?: string;
  audiences?: string;
  text?: string;
  primary_label?: string;
  primary_link?: string;
  secondary_label?: string;
  secondary_link?: string;
}

export interface ShowcaseBlock {
  blockType: 'showcase';
  id: string;
  collection_id: string;
  group_id?: string | null;
  created_at: Date;
  updated_at: Date;
  title: string;
  sort: number;
  anchor?: string;
  audiences?: string;
  eyebrow?: string;
  text?: string;
  stops?: { id: string; label: string; icon?: 'dashboard' | 'pages' | 'edit' | 'click' | 'images' | 'crop' | 'history' | 'search' | 'languages' | 'globe' | 'assistant' | 'bot' | 'users' | 'access' | 'inbox' | 'settings' | 'code' | 'blocks' | 'braces'; title: string; text?: string; image?: FileValue | null; image_dark?: FileValue | null; alt?: string; code?: string; caption?: string }[];
}

export interface ContactFormBlock {
  blockType: 'contact_form';
  id: string;
  collection_id: string;
  group_id?: string | null;
  created_at: Date;
  updated_at: Date;
  title: string;
  sort: number;
  anchor?: string;
  audiences?: string;
  eyebrow?: string;
  text?: string;
  points?: { id: string; text: string }[];
  maker_text?: string;
  maker_link?: string;
  subject?: string;
  submit_label?: string;
  success_title?: string;
  success_text?: string;
}

// Union Types
export type CollectionTypes = Post | Page;

export type GlobalTypes = FaqGlobal | MenuGlobal | DetailGlobal | SubmissionGlobal;

export type BlockTypes = HeroBlock | FeaturesBlock | GalleryBlock | RichTextBlock | MediaTextBlock | LatestPostsBlock | IntroBlock | ScreenshotBlock | StepsBlock | HighlightBlock | CommandsBlock | CallToActionBlock | ShowcaseBlock | ContactFormBlock;

// Slug Maps
export interface CollectionMap {
  'posts': Post;
  'pages': Page;
}

export interface GlobalMap {
  'faq': FaqGlobal;
  'menus': MenuGlobal;
  'details': DetailGlobal;
  'submissions': SubmissionGlobal;
}

export interface BlockMap {
  'hero': HeroBlock;
  'features': FeaturesBlock;
  'gallery': GalleryBlock;
  'rich_text': RichTextBlock;
  'media_text': MediaTextBlock;
  'latest_posts': LatestPostsBlock;
  'intro': IntroBlock;
  'screenshot': ScreenshotBlock;
  'steps': StepsBlock;
  'highlight': HighlightBlock;
  'commands': CommandsBlock;
  'call_to_action': CallToActionBlock;
  'showcase': ShowcaseBlock;
  'contact_form': ContactFormBlock;
}

/** Globals with one entry (`dataType: 'flat'`): `getGlobals` returns the entry itself. */
export type FlatGlobalSlug = 'details';

/** A file field: its id, or the file itself when loaded with `loadFullFileObjects`. */
export type FileValue = string | File;

/** A block group's settings (`blocks.groups` in settings.ts), as its node carries them. */
export interface BlockGroupSettings {
  anchor?: string | null;
  audiences?: string | null;
  layout?: 'stack' | 'grid' | 'flex' | null;
  columns?: '1' | '2' | '3' | '4' | 'auto-fit' | null;
  column_ratios?: string | null;
  gap?: '0' | '1' | '2' | '4' | '6' | '8' | null;
  padding?: 'none' | 'small' | 'medium' | 'large' | null;
  background_color?: string | null;
  rounded?: boolean | null;
}

// Core Table Types
export interface User {
  id: string;
  email: string;
  name?: string;
  password_hash: string;
  role: string;
  avatar?: string;
  image?: string;
  email_verified: boolean;
  status: string;
  last_login?: Date;
  // JSON-stringified preferences blob (date_format, locale, etc.).
  // Written by sailor-hooks; consumers read via JSON.parse.
  preferences?: string | null;
  created_at: Date;
  updated_at: Date;
}

export interface File {
  id: string;
  name: string;
  mime_type: string;
  size: number | null;
  path: string;
  url: string;
  hash: string | null;
  // Image pixel size as stored, orientation applied; null for other files.
  width: number | null;
  height: number | null;
  original_path: string | null;
  original_url: string | null;
  // JSON ImageEdits; read with parseImageEdits().
  edits: string | null;
  // JSON [{ path, url }] of replaced edited copies, kept until purge.
  previous_copies: string | null;
  alt: string | null;
  title: string | null;
  description: string | null;
  author: string | null;
  created_at: Date;
  updated_at: Date;
  deleted_at: Date | null;
  deleted_by: string | null;
}

export interface Tag {
  id: string;
  name: string;
  slug: string;
  color?: string;
  created_at: Date;
  updated_at: Date;
}

export interface Settings {
  key: string;
  value: string;
  description?: string;
  category: string;
  source: string;
  created_at: Date;
  updated_at: Date;
}

// Collection Definition Types
export interface CollectionDefinition {
  slug: string;
  name: { singular: string; plural: string };
  name_plural: string;
  description?: string;
  icon?: string;
  order?: number;
  /** Override the generated TS interface name (defaults to `singular(slug)` PascalCased). */
  typeName?: string;
  fields: Record<string, any>;
  options?: Record<string, any>;
}

export interface GlobalDefinition {
  slug: string;
  name: { singular: string; plural: string };
  description?: string;
  icon?: string;
  order?: number;
  /** Override the generated TS interface name (defaults to `singular(slug)` PascalCased + `Global` suffix). */
  typeName?: string;
  data_type?: string;
  fields: Record<string, any>;
  options?: Record<string, any>;
}
