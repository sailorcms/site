import { sqliteTable, text, integer, index, uniqueIndex } from 'drizzle-orm/sqlite-core';
import { relations } from 'drizzle-orm';
import { sql } from 'drizzle-orm';

// Core tables and relations
// Core tables generated using clean factory function
// The actual table definitions are created with provider-specific functions

export const users = sqliteTable(
  'users',
  {
    id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
    email: text('email').notNull().unique(),
    name: text('name'),
    email_verified: integer('email_verified').default(0),
    image: text('image'),
    role: text('role'),
    banned: integer('banned').default(0),
    ban_reason: text('ban_reason'),
    ban_expires: integer('ban_expires', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
    preferences: text('preferences'),
    created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
    updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
  },
  (table) => [
    index('users_email_idx').on(table.email),
    index('users_role_idx').on(table.role)
  ]
);

export const collectionTypes = sqliteTable('collection_types', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  name_singular: text('name_singular').notNull(),
  name_plural: text('name_plural').notNull(),
  slug: text('slug').notNull().unique(),
  description: text('description'),
  icon: text('icon'),
  options: text('options'),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
});

export const blockTypes = sqliteTable('block_types', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  name: text('name').notNull(),
  slug: text('slug').notNull().unique(),
  description: text('description'),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
});

export const globalTypes = sqliteTable('global_types', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  name_singular: text('name_singular').notNull(),
  name_plural: text('name_plural').notNull(),
  slug: text('slug').notNull().unique(),
  description: text('description'),
  icon: text('icon'),
  data_type: text('data_type').notNull(),
  options: text('options'),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
});

export const settings = sqliteTable('settings', {
  key: text('key').primaryKey().notNull(),
  value: text('value').notNull(),
  description: text('description'),
  category: text('category').notNull(),
  source: text('source').notNull().default("user"),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
});

export const files = sqliteTable(
  'files',
  {
    id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
    name: text('name').notNull(),
    mime_type: text('mime_type').notNull(),
    size: integer('size'),
    path: text('path').notNull(),
    url: text('url').notNull(),
    hash: text('hash'),
    // Pixel size of an image as stored (after any edit), EXIF orientation applied.
    width: integer('width'),
    height: integer('height'),
    // Set once the image has been edited: `path`/`url` then point at the
    // rendered copy, these at the untouched upload that edits re-render from.
    original_path: text('original_path'),
    original_url: text('original_url'),
    // JSON ImageEdits (crop, rotate, flip, focus); see core/files/image-edits.ts.
    edits: text('edits'),
    // JSON [{ path, url }] of rendered copies replaced by later edits. Kept
    // so URLs already copied out (rich text, shares) keep working; removed
    // when the file is purged.
    previous_copies: text('previous_copies'),
    alt: text('alt'),
    title: text('title'),
    description: text('description'),
    author: text('author'),
    created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
    updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
    deleted_at: integer('deleted_at', { mode: 'timestamp' }),
    deleted_by: text('deleted_by')
  },
  (table) => [
    index('files_name_idx').on(table.name),
    index('files_mime_type_idx').on(table.mime_type),
    index('files_created_at_idx').on(table.created_at),
    index('files_hash_idx').on(table.hash)
  ]
);

export const tags = sqliteTable(
  'tags',
  {
    id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
    name: text('name').notNull(),
    slug: text('slug').notNull(),
    scope: text('scope'),
    created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
    updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
    deleted_at: integer('deleted_at', { mode: 'timestamp' }),
    deleted_by: text('deleted_by')
  },
  (table) => [
    index('tags_name_idx').on(table.name),
    index('tags_slug_idx').on(table.slug),
    index('tags_scope_idx').on(table.scope),
    uniqueIndex('tags_name_scope_unique_idx').on(table.name, table.scope)
  ]
);

export const taggables = sqliteTable(
  'taggables',
  {
    id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
    tag_id: text('tag_id').notNull(),
    taggable_type: text('taggable_type').notNull(),
    taggable_id: text('taggable_id').notNull(),
    created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
  },
  (table) => [
    index('taggables_tag_id_idx').on(table.tag_id),
    index('taggables_taggable_type_idx').on(table.taggable_type),
    index('taggables_taggable_id_idx').on(table.taggable_id),
    index('taggables_composite_idx').on(table.taggable_type, table.taggable_id),
    index('taggables_unique_idx').on(table.tag_id, table.taggable_type, table.taggable_id)
  ]
);

export const searchIndex = sqliteTable(
  'search_index',
  {
    id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
    entity_type: text('entity_type').notNull(),
    entity_name: text('entity_name').notNull(),
    entity_id: text('entity_id').notNull(),
    locale: text('locale'),
    title: text('title'),
    searchable_text: text('searchable_text').notNull(),
    status: text('status'),
    updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
  },
  (table) => [
    uniqueIndex('search_index_entity_unique_idx').on(table.entity_type, table.entity_name, table.entity_id, table.locale),
    index('search_index_entity_idx').on(table.entity_type, table.entity_name),
    index('search_index_locale_idx').on(table.locale),
    index('search_index_status_updated_idx').on(table.status, table.updated_at)
  ]
);

export const accounts = sqliteTable(
  'accounts',
  {
    id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
    user_id: text('user_id').notNull(),
    account_id: text('account_id').notNull(),
    provider_id: text('provider_id').notNull(),
    // better-auth >=1.7 scopes account identity by issuer rather than by
    // provider_id alone: 'local:credential' for password accounts,
    // 'local:oauth:<providerId>' for social ones (a real OIDC provider can
    // supply its own). Nullable at the DB level so the column can be added to
    // a populated table — better-auth always writes it on new rows, and
    // `npx sailor db:repair-accounts` backfills pre-1.7 ones. Inert on 1.6.
    issuer: text('issuer'),
    access_token: text('access_token'),
    refresh_token: text('refresh_token'),
    id_token: text('id_token'),
    access_token_expires_at: integer('access_token_expires_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
    refresh_token_expires_at: integer('refresh_token_expires_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
    scope: text('scope'),
    password: text('password'),
    created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
    updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
  },
  (table) => [
    // Mirrors better-auth's own account index. NULL issuers (pre-backfill)
    // count as distinct in SQLite/Postgres, so this builds cleanly on a
    // populated table; the backfill is what can surface real duplicates,
    // which is why db:repair-accounts checks for them before writing.
    uniqueIndex('accounts_issuer_account_id_idx').on(table.issuer, table.account_id),
    index('accounts_user_id_idx').on(table.user_id)
  ]
);

export const sessions = sqliteTable('sessions', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  user_id: text('user_id').notNull(),
  token: text('token').notNull(),
  expires_at: text('expires_at').notNull(),
  ip_address: text('ip_address'),
  user_agent: text('user_agent'),
  impersonated_by: text('impersonated_by'),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
});

export const verifications = sqliteTable('verifications', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  identifier: text('identifier').notNull(),
  value: text('value').notNull(),
  expires_at: text('expires_at').notNull(),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
});

export const mailEvents = sqliteTable(
  'mail_events',
  {
    id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
    created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
    // updated_at is nullable so an existing-data ALTER TABLE migration doesn't
    // trip SQLite's "NOT NULL with NULL default" rule when adding the column.
    // Application code stamps it on every write, so reads can rely on it.
    updated_at: integer('updated_at', { mode: 'timestamp' }),
    driver: text('driver').notNull(),
    to_address: text('to_address').notNull(),
    subject: text('subject').notNull(),
    body_text: text('body_text'),
    body_html: text('body_html'),
    status: text('status').notNull(),
    message_id: text('message_id'),
    error_message: text('error_message'),
    // Nullable + default 1 so backfilling existing rows on ALTER TABLE succeeds.
    // Reads use attempts ?? 1 since the application always sets it on insert.
    attempts: integer('attempts').default(1),
    user_id: text('user_id')
  },
  (table) => [
    index('mail_events_status_idx').on(table.status, table.created_at),
    index('mail_events_to_idx').on(table.to_address),
    index('mail_events_created_at_idx').on(table.created_at)
  ]
);

export const revisions = sqliteTable(
  'revisions',
  {
    id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
    entity_type: text('entity_type').notNull(),
    entity_id: text('entity_id').notNull(),
    data: text('data').notNull(),
    created_by: text('created_by'),
    // The access token the change came through (MCP), null for admin saves
    token_id: text('token_id'),
    created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
  },
  (table) => [
    index('revisions_entity_idx').on(table.entity_type, table.entity_id, table.created_at),
    index('revisions_created_at_idx').on(table.created_at)
  ]
);

export const apiTokens = sqliteTable(
  'api_tokens',
  {
    id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
    user_id: text('user_id').notNull(),
    name: text('name').notNull(),
    token_hash: text('token_hash').notNull(),
    prefix: text('prefix').notNull(),
    scopes: text('scopes').notNull(),
    last_used_at: integer('last_used_at', { mode: 'timestamp' }),
    expires_at: integer('expires_at', { mode: 'timestamp' }),
    created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
  },
  (table) => [
    uniqueIndex('api_tokens_hash_idx').on(table.token_hash),
    index('api_tokens_user_idx').on(table.user_id)
  ]
);

export const redirects = sqliteTable(
  'redirects',
  {
    id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
    from_path: text('from_path').notNull(),
    to_path: text('to_path').notNull(),
    status_code: integer('status_code').notNull().default(301),
    is_active: integer('is_active', { mode: 'boolean' }).notNull().default(true),
    source: text('source').notNull().default("manual"),
    hit_count: integer('hit_count').notNull().default(0),
    last_hit_at: integer('last_hit_at', { mode: 'timestamp' }),
    created_by: text('created_by'),
    created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
    updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
  },
  (table) => [
    uniqueIndex('redirects_from_path_idx').on(table.from_path),
    index('redirects_to_path_idx').on(table.to_path)
  ]
);

export const brokenLinks = sqliteTable(
  'broken_links',
  {
    id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
    path: text('path').notNull(),
    hit_count: integer('hit_count').notNull().default(1),
    referrer: text('referrer'),
    ignored: integer('ignored', { mode: 'boolean' }).notNull().default(false),
    suggestion: text('suggestion'),
    suggested_at: integer('suggested_at', { mode: 'timestamp' }),
    first_seen_at: integer('first_seen_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
    last_seen_at: integer('last_seen_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
  },
  (table) => [
    uniqueIndex('broken_links_path_idx').on(table.path),
    index('broken_links_hits_idx').on(table.hit_count)
  ]
);

export const blockGroups = sqliteTable(
  'block_groups',
  {
    id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
    collection_id: text('collection_id').notNull(),
    sort: integer('sort').notNull().default(0),
    anchor: text('anchor'),
    audiences: text('audiences'),
    layout: text('layout'),
    columns: text('columns'),
    column_ratios: text('column_ratios'),
    gap: text('gap'),
    padding: text('padding'),
    background_color: text('background_color'),
    rounded: integer('rounded', { mode: 'boolean' }),
    created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
    updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
    deleted_at: integer('deleted_at', { mode: 'timestamp' }),
    deleted_by: text('deleted_by')
  },
  (table) => [
    index('block_groups_collection_id_idx').on(table.collection_id)
  ]
);

export const usersRelations = relations(users, ({ many }) => ({
  accounts: many(accounts),
  sessions: many(sessions),
  apiTokens: many(apiTokens)
}));

export const apiTokensRelations = relations(apiTokens, ({ one }) => ({
  user: one(users, {
    fields: [apiTokens.user_id],
    references: [users.id]
  })
}));

export const accountsRelations = relations(accounts, ({ one }) => ({
  user: one(users, {
    fields: [accounts.user_id],
    references: [users.id]
  })
}));

export const sessionsRelations = relations(sessions, ({ one }) => ({
  user: one(users, {
    fields: [sessions.user_id],
    references: [users.id]
  }),
  impersonatedBy: one(users, {
    fields: [sessions.impersonated_by],
    references: [users.id]
  })
}));

export const collectionTypesRelations = relations(collectionTypes, ({ many }) => ({
  blocks: many(blockTypes)
}));

export const blockTypesRelations = relations(blockTypes, ({ one }) => ({
  collectionType: one(collectionTypes, {
    fields: [blockTypes.id],
    references: [collectionTypes.id]
  })
}));

export const tagsRelations = relations(tags, ({ many }) => ({
  taggables: many(taggables)
}));

export const taggablesRelations = relations(taggables, ({ one }) => ({
  tag: one(tags, {
    fields: [taggables.tag_id],
    references: [tags.id]
  })
}));

export const filesRelations = relations(files, ({ many }) => ({
  taggables: many(taggables)
}));

export const revisionsRelations = relations(revisions, ({ one }) => ({
  createdBy: one(users, {
    fields: [revisions.created_by],
    references: [users.id]
  })
}));

// Generated entity tables
export const global_faq = sqliteTable('global_faq', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  deleted_at: integer('deleted_at', { mode: 'timestamp' }),
  deleted_by: text('deleted_by'),
  title: text('title').notNull(),
  slug: text('slug').unique(),
  status: text('status').notNull().default("published"),
  author: text('author'),
  sort: integer('sort').notNull().default(0),
  parent_id: text('parent_id'),
  last_modified_by: text('last_modified_by'),
  answer: text('answer').notNull(),
  featured: integer('featured', { mode: 'boolean' }).default(false)
});
export const global_menus = sqliteTable('global_menus', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  deleted_at: integer('deleted_at', { mode: 'timestamp' }),
  deleted_by: text('deleted_by')
});
export const global_menus_locales = sqliteTable('global_menus_locales', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  menus_id: text('menus_id').notNull().references(() => global_menus.id),
  locale: text('locale').notNull(),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  last_modified_by: text('last_modified_by'),
  title: text('title').notNull(),
  slug: text('slug').notNull(),
  status: text('status').notNull().default("published"),
  author: text('author'),
  sort: integer('sort').notNull().default(0),
  parent_id: text('parent_id'),
  text: text('text'),
  small_print: text('small_print')
}, (table) => [
  uniqueIndex('global_menus_locales_item_locale_unique_idx').on(table.menus_id, table.locale),
  uniqueIndex('global_menus_locales_slug_locale_unique_idx').on(table.slug, table.locale)
]);
export const global_menus_items = sqliteTable('global_menus_items', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  global_id: text('global_id').notNull(),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  label: text('label'),
  url: text('url'),
  target: text('target'),
  parent_id: text('parent_id')
});
export const global_details = sqliteTable('global_details', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  deleted_at: integer('deleted_at', { mode: 'timestamp' }),
  deleted_by: text('deleted_by'),
  last_modified_by: text('last_modified_by'),
  email: text('email'),
  address: text('address'),
  footerText: text('footerText')
});
export const global_details_social_media = sqliteTable('global_details_social_media', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  global_id: text('global_id').notNull(),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  title: text('title'),
  url: text('url'),
  parent_id: text('parent_id')
});
export const global_submissions = sqliteTable('global_submissions', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  deleted_at: integer('deleted_at', { mode: 'timestamp' }),
  deleted_by: text('deleted_by'),
  title: text('title').notNull(),
  slug: text('slug').unique(),
  status: text('status').notNull().default("published"),
  author: text('author'),
  sort: integer('sort').notNull().default(0),
  parent_id: text('parent_id'),
  last_modified_by: text('last_modified_by'),
  subject: text('subject').notNull(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  phone: text('phone'),
  company: text('company'),
  inquiry_status: text('inquiry_status').default("new"),
  message: text('message').notNull(),
  source: text('source'),
  notes: text('notes')
});
export const collection_posts = sqliteTable('collection_posts', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  deleted_at: integer('deleted_at', { mode: 'timestamp' }),
  deleted_by: text('deleted_by'),
  author: text('author')
});
export const collection_posts_locales = sqliteTable('collection_posts_locales', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  posts_id: text('posts_id').notNull().references(() => collection_posts.id),
  locale: text('locale').notNull(),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  last_modified_by: text('last_modified_by'),
  title: text('title').notNull(),
  slug: text('slug').notNull(),
  status: text('status').notNull(),
  sort: integer('sort').notNull().default(0),
  parent_id: text('parent_id'),
  meta_title: text('meta_title'),
  meta_description: text('meta_description'),
  og_title: text('og_title'),
  og_description: text('og_description'),
  canonical_url: text('canonical_url'),
  noindex: integer('noindex', { mode: 'boolean' }).default(false),
  content: text('content'),
  excerpt: text('excerpt')
}, (table) => [
  uniqueIndex('collection_posts_locales_item_locale_unique_idx').on(table.posts_id, table.locale),
  uniqueIndex('collection_posts_locales_slug_locale_unique_idx').on(table.slug, table.locale)
]);
export const collection_posts_featured_image = sqliteTable('collection_posts_featured_image', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  parent_id: text('parent_id'),
  parent_type: text('parent_type').notNull(),
  file_id: text('file_id').notNull(),
  sort: integer('sort').notNull().default(0),
  alt_override: text('alt_override'),
  crop: text('crop'),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
});
export const collection_posts_og_image = sqliteTable('collection_posts_og_image', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  parent_id: text('parent_id'),
  parent_type: text('parent_type').notNull(),
  file_id: text('file_id').notNull(),
  sort: integer('sort').notNull().default(0),
  alt_override: text('alt_override'),
  crop: text('crop'),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
});
export const collection_pages = sqliteTable('collection_pages', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  deleted_at: integer('deleted_at', { mode: 'timestamp' }),
  deleted_by: text('deleted_by'),
  author: text('author')
});
export const collection_pages_locales = sqliteTable('collection_pages_locales', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  pages_id: text('pages_id').notNull().references(() => collection_pages.id),
  locale: text('locale').notNull(),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  last_modified_by: text('last_modified_by'),
  title: text('title').notNull(),
  slug: text('slug').notNull(),
  status: text('status').notNull(),
  sort: integer('sort').notNull().default(0),
  parent_id: text('parent_id'),
  meta_title: text('meta_title'),
  meta_description: text('meta_description'),
  og_title: text('og_title'),
  og_description: text('og_description'),
  canonical_url: text('canonical_url'),
  noindex: integer('noindex', { mode: 'boolean' }).default(false),
  content: text('content'),
  excerpt: text('excerpt')
}, (table) => [
  uniqueIndex('collection_pages_locales_item_locale_unique_idx').on(table.pages_id, table.locale),
  uniqueIndex('collection_pages_locales_slug_locale_unique_idx').on(table.slug, table.locale)
]);
export const collection_pages_featured_image = sqliteTable('collection_pages_featured_image', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  parent_id: text('parent_id'),
  parent_type: text('parent_type').notNull(),
  file_id: text('file_id').notNull(),
  sort: integer('sort').notNull().default(0),
  alt_override: text('alt_override'),
  crop: text('crop'),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
});
export const collection_pages_og_image = sqliteTable('collection_pages_og_image', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  parent_id: text('parent_id'),
  parent_type: text('parent_type').notNull(),
  file_id: text('file_id').notNull(),
  sort: integer('sort').notNull().default(0),
  alt_override: text('alt_override'),
  crop: text('crop'),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
});
export const block_hero = sqliteTable('block_hero', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  collection_id: text('collection_id').notNull(),
  group_id: text('group_id'),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  deleted_at: integer('deleted_at', { mode: 'timestamp' }),
  deleted_by: text('deleted_by'),
  title: text('title').notNull(),
  anchor: text('anchor'),
  audiences: text('audiences'),
  subtitle: text('subtitle'),
  content: text('content')
});
export const block_hero_background_image = sqliteTable('block_hero_background_image', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  parent_id: text('parent_id'),
  parent_type: text('parent_type').notNull(),
  file_id: text('file_id').notNull(),
  sort: integer('sort').notNull().default(0),
  alt_override: text('alt_override'),
  crop: text('crop'),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
});
export const block_features = sqliteTable('block_features', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  collection_id: text('collection_id').notNull(),
  group_id: text('group_id'),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  deleted_at: integer('deleted_at', { mode: 'timestamp' }),
  deleted_by: text('deleted_by'),
  title: text('title').notNull(),
  anchor: text('anchor'),
  audiences: text('audiences'),
  eyebrow: text('eyebrow'),
  subtitle: text('subtitle')
});
export const block_features_features = sqliteTable('block_features_features', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  block_id: text('block_id').notNull(),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  title: text('title'),
  subtitle: text('subtitle'),
  content: text('content'),
  icon: text('icon'),
  parent_id: text('parent_id')
});
export const block_features_features_cta = sqliteTable('block_features_features_cta', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  parent_id: text('parent_id'),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  title: text('title'),
  link: text('link')
});
export const block_gallery = sqliteTable('block_gallery', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  collection_id: text('collection_id').notNull(),
  group_id: text('group_id'),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  deleted_at: integer('deleted_at', { mode: 'timestamp' }),
  deleted_by: text('deleted_by'),
  title: text('title'),
  anchor: text('anchor'),
  audiences: text('audiences')
});
export const block_gallery_images = sqliteTable('block_gallery_images', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  parent_id: text('parent_id'),
  parent_type: text('parent_type').notNull(),
  file_id: text('file_id').notNull(),
  sort: integer('sort').notNull().default(0),
  alt_override: text('alt_override'),
  crop: text('crop'),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
});
export const block_rich_text = sqliteTable('block_rich_text', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  collection_id: text('collection_id').notNull(),
  group_id: text('group_id'),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  deleted_at: integer('deleted_at', { mode: 'timestamp' }),
  deleted_by: text('deleted_by'),
  title: text('title'),
  anchor: text('anchor'),
  audiences: text('audiences'),
  content: text('content').notNull()
});
export const block_media_text = sqliteTable('block_media_text', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  collection_id: text('collection_id').notNull(),
  group_id: text('group_id'),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  deleted_at: integer('deleted_at', { mode: 'timestamp' }),
  deleted_by: text('deleted_by'),
  title: text('title').notNull(),
  anchor: text('anchor'),
  audiences: text('audiences'),
  subtitle: text('subtitle'),
  content: text('content'),
  image_position: text('image_position')
});
export const block_media_text_image = sqliteTable('block_media_text_image', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  parent_id: text('parent_id'),
  parent_type: text('parent_type').notNull(),
  file_id: text('file_id').notNull(),
  sort: integer('sort').notNull().default(0),
  alt_override: text('alt_override'),
  crop: text('crop'),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
});
export const block_latest_posts = sqliteTable('block_latest_posts', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  collection_id: text('collection_id').notNull(),
  group_id: text('group_id'),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  deleted_at: integer('deleted_at', { mode: 'timestamp' }),
  deleted_by: text('deleted_by'),
  title: text('title'),
  anchor: text('anchor'),
  audiences: text('audiences'),
  eyebrow: text('eyebrow')
});
export const block_intro = sqliteTable('block_intro', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  collection_id: text('collection_id').notNull(),
  group_id: text('group_id'),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  deleted_at: integer('deleted_at', { mode: 'timestamp' }),
  deleted_by: text('deleted_by'),
  title: text('title').notNull(),
  anchor: text('anchor'),
  audiences: text('audiences'),
  eyebrow: text('eyebrow'),
  text: text('text'),
  primary_label: text('primary_label'),
  primary_link: text('primary_link'),
  secondary_label: text('secondary_label'),
  secondary_link: text('secondary_link'),
  commands: text('commands'),
  note: text('note')
});
export const block_screenshot = sqliteTable('block_screenshot', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  collection_id: text('collection_id').notNull(),
  group_id: text('group_id'),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  deleted_at: integer('deleted_at', { mode: 'timestamp' }),
  deleted_by: text('deleted_by'),
  title: text('title'),
  anchor: text('anchor'),
  audiences: text('audiences'),
  alt: text('alt'),
  caption: text('caption')
});
export const block_screenshot_image = sqliteTable('block_screenshot_image', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  parent_id: text('parent_id'),
  parent_type: text('parent_type').notNull(),
  file_id: text('file_id').notNull(),
  sort: integer('sort').notNull().default(0),
  alt_override: text('alt_override'),
  crop: text('crop'),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
});
export const block_screenshot_image_dark = sqliteTable('block_screenshot_image_dark', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  parent_id: text('parent_id'),
  parent_type: text('parent_type').notNull(),
  file_id: text('file_id').notNull(),
  sort: integer('sort').notNull().default(0),
  alt_override: text('alt_override'),
  crop: text('crop'),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
});
export const block_steps = sqliteTable('block_steps', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  collection_id: text('collection_id').notNull(),
  group_id: text('group_id'),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  deleted_at: integer('deleted_at', { mode: 'timestamp' }),
  deleted_by: text('deleted_by'),
  title: text('title').notNull(),
  anchor: text('anchor'),
  audiences: text('audiences'),
  eyebrow: text('eyebrow')
});
export const block_steps_steps = sqliteTable('block_steps_steps', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  block_id: text('block_id').notNull(),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  title: text('title'),
  text: text('text'),
  parent_id: text('parent_id')
});
export const block_steps_samples = sqliteTable('block_steps_samples', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  block_id: text('block_id').notNull(),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  caption: text('caption'),
  code: text('code'),
  parent_id: text('parent_id')
});
export const block_highlight = sqliteTable('block_highlight', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  collection_id: text('collection_id').notNull(),
  group_id: text('group_id'),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  deleted_at: integer('deleted_at', { mode: 'timestamp' }),
  deleted_by: text('deleted_by'),
  title: text('title').notNull(),
  anchor: text('anchor'),
  audiences: text('audiences'),
  eyebrow: text('eyebrow'),
  text: text('text'),
  code: text('code'),
  link_label: text('link_label'),
  link: text('link')
});
export const block_commands = sqliteTable('block_commands', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  collection_id: text('collection_id').notNull(),
  group_id: text('group_id'),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  deleted_at: integer('deleted_at', { mode: 'timestamp' }),
  deleted_by: text('deleted_by'),
  title: text('title').notNull(),
  anchor: text('anchor'),
  audiences: text('audiences'),
  eyebrow: text('eyebrow'),
  text: text('text'),
  footnote: text('footnote')
});
export const block_commands_commands = sqliteTable('block_commands_commands', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  block_id: text('block_id').notNull(),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  command: text('command'),
  description: text('description'),
  parent_id: text('parent_id')
});
export const block_call_to_action = sqliteTable('block_call_to_action', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  collection_id: text('collection_id').notNull(),
  group_id: text('group_id'),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  deleted_at: integer('deleted_at', { mode: 'timestamp' }),
  deleted_by: text('deleted_by'),
  title: text('title').notNull(),
  anchor: text('anchor'),
  audiences: text('audiences'),
  text: text('text'),
  primary_label: text('primary_label'),
  primary_link: text('primary_link'),
  secondary_label: text('secondary_label'),
  secondary_link: text('secondary_link')
});
export const block_showcase = sqliteTable('block_showcase', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  collection_id: text('collection_id').notNull(),
  group_id: text('group_id'),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  deleted_at: integer('deleted_at', { mode: 'timestamp' }),
  deleted_by: text('deleted_by'),
  title: text('title').notNull(),
  anchor: text('anchor'),
  audiences: text('audiences'),
  eyebrow: text('eyebrow'),
  text: text('text')
});
export const block_showcase_stops = sqliteTable('block_showcase_stops', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  block_id: text('block_id').notNull(),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  label: text('label'),
  icon: text('icon'),
  title: text('title'),
  text: text('text'),
  alt: text('alt'),
  code: text('code'),
  caption: text('caption'),
  parent_id: text('parent_id')
});
export const block_showcase_stops_image = sqliteTable('block_showcase_stops_image', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  parent_id: text('parent_id'),
  parent_type: text('parent_type').notNull(),
  file_id: text('file_id').notNull(),
  sort: integer('sort').notNull().default(0),
  alt_override: text('alt_override'),
  crop: text('crop'),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
});
export const block_showcase_stops_image_dark = sqliteTable('block_showcase_stops_image_dark', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  parent_id: text('parent_id'),
  parent_type: text('parent_type').notNull(),
  file_id: text('file_id').notNull(),
  sort: integer('sort').notNull().default(0),
  alt_override: text('alt_override'),
  crop: text('crop'),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date())
});
export const block_contact_form = sqliteTable('block_contact_form', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  collection_id: text('collection_id').notNull(),
  group_id: text('group_id'),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  deleted_at: integer('deleted_at', { mode: 'timestamp' }),
  deleted_by: text('deleted_by'),
  title: text('title').notNull(),
  anchor: text('anchor'),
  audiences: text('audiences'),
  eyebrow: text('eyebrow'),
  text: text('text'),
  maker_text: text('maker_text'),
  maker_link: text('maker_link'),
  subject: text('subject'),
  submit_label: text('submit_label'),
  success_title: text('success_title'),
  success_text: text('success_text')
});
export const block_contact_form_points = sqliteTable('block_contact_form_points', {
  id: text('id').primaryKey().notNull().$defaultFn(() => crypto.randomUUID()),
  block_id: text('block_id').notNull(),
  sort: integer('sort').notNull().default(0),
  created_at: integer('created_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  updated_at: integer('updated_at', { mode: 'timestamp' }).notNull().$defaultFn(() => new Date()),
  text: text('text'),
  parent_id: text('parent_id')
});

// Generated relations
// Standard relations
export const global_menus_localesRelations = relations(global_menus_locales, ({ one }) => ({
  menus_id: one(global_menus, {
    fields: [global_menus_locales.menus_id],
    references: [global_menus.id]
  })
}));
export const global_menus_itemsRelations = relations(global_menus_items, ({ one }) => ({
  global_id: one(global_menus, {
    fields: [global_menus_items.global_id],
    references: [global_menus.id]
  })
}));
export const global_details_social_mediaRelations = relations(global_details_social_media, ({ one }) => ({
  global_id: one(global_details, {
    fields: [global_details_social_media.global_id],
    references: [global_details.id]
  })
}));
export const collection_posts_localesRelations = relations(collection_posts_locales, ({ one }) => ({
  posts_id: one(collection_posts, {
    fields: [collection_posts_locales.posts_id],
    references: [collection_posts.id]
  })
}));
export const collection_pages_localesRelations = relations(collection_pages_locales, ({ one }) => ({
  pages_id: one(collection_pages, {
    fields: [collection_pages_locales.pages_id],
    references: [collection_pages.id]
  })
}));
export const block_features_featuresRelations = relations(block_features_features, ({ one }) => ({
  block_id: one(block_features, {
    fields: [block_features_features.block_id],
    references: [block_features.id]
  })
}));
export const block_features_features_ctaRelations = relations(block_features_features_cta, ({ one }) => ({
  parent_id: one(block_features_features, {
    fields: [block_features_features_cta.parent_id],
    references: [block_features_features.id]
  })
}));
export const block_steps_stepsRelations = relations(block_steps_steps, ({ one }) => ({
  block_id: one(block_steps, {
    fields: [block_steps_steps.block_id],
    references: [block_steps.id]
  })
}));
export const block_steps_samplesRelations = relations(block_steps_samples, ({ one }) => ({
  block_id: one(block_steps, {
    fields: [block_steps_samples.block_id],
    references: [block_steps.id]
  })
}));
export const block_commands_commandsRelations = relations(block_commands_commands, ({ one }) => ({
  block_id: one(block_commands, {
    fields: [block_commands_commands.block_id],
    references: [block_commands.id]
  })
}));
export const block_showcase_stopsRelations = relations(block_showcase_stops, ({ one }) => ({
  block_id: one(block_showcase, {
    fields: [block_showcase_stops.block_id],
    references: [block_showcase.id]
  })
}));
export const block_contact_form_pointsRelations = relations(block_contact_form_points, ({ one }) => ({
  block_id: one(block_contact_form, {
    fields: [block_contact_form_points.block_id],
    references: [block_contact_form.id]
  })
}));
// File relations
export const collection_posts_featured_imageRelations = relations(collection_posts_featured_image, ({ one }) => ({
  parent: one(collection_posts, {
    fields: [collection_posts_featured_image.parent_id],
    references: [collection_posts.id]
  }),
  file: one(files, {
    fields: [collection_posts_featured_image.file_id],
    references: [files.id]
  })
}));
export const collection_posts_og_imageRelations = relations(collection_posts_og_image, ({ one }) => ({
  parent: one(collection_posts, {
    fields: [collection_posts_og_image.parent_id],
    references: [collection_posts.id]
  }),
  file: one(files, {
    fields: [collection_posts_og_image.file_id],
    references: [files.id]
  })
}));
export const collection_pages_featured_imageRelations = relations(collection_pages_featured_image, ({ one }) => ({
  parent: one(collection_pages, {
    fields: [collection_pages_featured_image.parent_id],
    references: [collection_pages.id]
  }),
  file: one(files, {
    fields: [collection_pages_featured_image.file_id],
    references: [files.id]
  })
}));
export const collection_pages_og_imageRelations = relations(collection_pages_og_image, ({ one }) => ({
  parent: one(collection_pages, {
    fields: [collection_pages_og_image.parent_id],
    references: [collection_pages.id]
  }),
  file: one(files, {
    fields: [collection_pages_og_image.file_id],
    references: [files.id]
  })
}));
export const block_hero_background_imageRelations = relations(block_hero_background_image, ({ one }) => ({
  parent: one(block_hero, {
    fields: [block_hero_background_image.parent_id],
    references: [block_hero.id]
  }),
  file: one(files, {
    fields: [block_hero_background_image.file_id],
    references: [files.id]
  })
}));
export const block_gallery_imagesRelations = relations(block_gallery_images, ({ one }) => ({
  parent: one(block_gallery, {
    fields: [block_gallery_images.parent_id],
    references: [block_gallery.id]
  }),
  file: one(files, {
    fields: [block_gallery_images.file_id],
    references: [files.id]
  })
}));
export const block_media_text_imageRelations = relations(block_media_text_image, ({ one }) => ({
  parent: one(block_media_text, {
    fields: [block_media_text_image.parent_id],
    references: [block_media_text.id]
  }),
  file: one(files, {
    fields: [block_media_text_image.file_id],
    references: [files.id]
  })
}));
export const block_screenshot_imageRelations = relations(block_screenshot_image, ({ one }) => ({
  parent: one(block_screenshot, {
    fields: [block_screenshot_image.parent_id],
    references: [block_screenshot.id]
  }),
  file: one(files, {
    fields: [block_screenshot_image.file_id],
    references: [files.id]
  })
}));
export const block_screenshot_image_darkRelations = relations(block_screenshot_image_dark, ({ one }) => ({
  parent: one(block_screenshot, {
    fields: [block_screenshot_image_dark.parent_id],
    references: [block_screenshot.id]
  }),
  file: one(files, {
    fields: [block_screenshot_image_dark.file_id],
    references: [files.id]
  })
}));
export const block_showcase_stops_imageRelations = relations(block_showcase_stops_image, ({ one }) => ({
  parent: one(block_showcase_stops, {
    fields: [block_showcase_stops_image.parent_id],
    references: [block_showcase_stops.id]
  }),
  file: one(files, {
    fields: [block_showcase_stops_image.file_id],
    references: [files.id]
  })
}));
export const block_showcase_stops_image_darkRelations = relations(block_showcase_stops_image_dark, ({ one }) => ({
  parent: one(block_showcase_stops, {
    fields: [block_showcase_stops_image_dark.parent_id],
    references: [block_showcase_stops.id]
  }),
  file: one(files, {
    fields: [block_showcase_stops_image_dark.file_id],
    references: [files.id]
  })
}));
// Junction table relations