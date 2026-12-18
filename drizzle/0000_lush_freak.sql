CREATE TABLE `accounts` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`account_id` text NOT NULL,
	`provider_id` text NOT NULL,
	`issuer` text,
	`access_token` text,
	`refresh_token` text,
	`id_token` text,
	`access_token_expires_at` integer NOT NULL,
	`refresh_token_expires_at` integer NOT NULL,
	`scope` text,
	`password` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `accounts_issuer_account_id_idx` ON `accounts` (`issuer`,`account_id`);--> statement-breakpoint
CREATE INDEX `accounts_user_id_idx` ON `accounts` (`user_id`);--> statement-breakpoint
CREATE TABLE `api_tokens` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`name` text NOT NULL,
	`token_hash` text NOT NULL,
	`prefix` text NOT NULL,
	`scopes` text NOT NULL,
	`last_used_at` integer,
	`expires_at` integer,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `api_tokens_hash_idx` ON `api_tokens` (`token_hash`);--> statement-breakpoint
CREATE INDEX `api_tokens_user_idx` ON `api_tokens` (`user_id`);--> statement-breakpoint
CREATE TABLE `block_groups` (
	`id` text PRIMARY KEY NOT NULL,
	`collection_id` text NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`anchor` text,
	`layout` text,
	`columns` text,
	`column_ratios` text,
	`gap` text,
	`padding` text,
	`background_color` text,
	`rounded` integer,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`deleted_by` text
);
--> statement-breakpoint
CREATE INDEX `block_groups_collection_id_idx` ON `block_groups` (`collection_id`);--> statement-breakpoint
CREATE TABLE `block_types` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`slug` text NOT NULL,
	`description` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `block_types_slug_unique` ON `block_types` (`slug`);--> statement-breakpoint
CREATE TABLE `block_features` (
	`id` text PRIMARY KEY NOT NULL,
	`collection_id` text NOT NULL,
	`group_id` text,
	`sort` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`deleted_by` text,
	`title` text NOT NULL,
	`anchor` text,
	`subtitle` text
);
--> statement-breakpoint
CREATE TABLE `block_features_features` (
	`id` text PRIMARY KEY NOT NULL,
	`block_id` text NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`title` text,
	`subtitle` text,
	`content` text,
	`icon` text,
	`parent_id` text
);
--> statement-breakpoint
CREATE TABLE `block_features_features_cta` (
	`id` text PRIMARY KEY NOT NULL,
	`parent_id` text,
	`sort` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`title` text,
	`link` text
);
--> statement-breakpoint
CREATE TABLE `block_gallery` (
	`id` text PRIMARY KEY NOT NULL,
	`collection_id` text NOT NULL,
	`group_id` text,
	`sort` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`deleted_by` text,
	`title` text,
	`anchor` text
);
--> statement-breakpoint
CREATE TABLE `block_gallery_images` (
	`id` text PRIMARY KEY NOT NULL,
	`parent_id` text,
	`parent_type` text NOT NULL,
	`file_id` text NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`alt_override` text,
	`crop` text,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `block_hero` (
	`id` text PRIMARY KEY NOT NULL,
	`collection_id` text NOT NULL,
	`group_id` text,
	`sort` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`deleted_by` text,
	`title` text NOT NULL,
	`anchor` text,
	`subtitle` text,
	`content` text
);
--> statement-breakpoint
CREATE TABLE `block_hero_background_image` (
	`id` text PRIMARY KEY NOT NULL,
	`parent_id` text,
	`parent_type` text NOT NULL,
	`file_id` text NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`alt_override` text,
	`crop` text,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `block_latest_posts` (
	`id` text PRIMARY KEY NOT NULL,
	`collection_id` text NOT NULL,
	`group_id` text,
	`sort` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`deleted_by` text,
	`title` text,
	`anchor` text
);
--> statement-breakpoint
CREATE TABLE `block_media_text` (
	`id` text PRIMARY KEY NOT NULL,
	`collection_id` text NOT NULL,
	`group_id` text,
	`sort` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`deleted_by` text,
	`title` text NOT NULL,
	`anchor` text,
	`subtitle` text,
	`content` text,
	`image_position` text
);
--> statement-breakpoint
CREATE TABLE `block_media_text_image` (
	`id` text PRIMARY KEY NOT NULL,
	`parent_id` text,
	`parent_type` text NOT NULL,
	`file_id` text NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`alt_override` text,
	`crop` text,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `block_rich_text` (
	`id` text PRIMARY KEY NOT NULL,
	`collection_id` text NOT NULL,
	`group_id` text,
	`sort` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`deleted_by` text,
	`title` text,
	`anchor` text,
	`content` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `block_services` (
	`id` text PRIMARY KEY NOT NULL,
	`collection_id` text NOT NULL,
	`group_id` text,
	`sort` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`deleted_by` text,
	`title` text NOT NULL,
	`anchor` text,
	`subtitle` text
);
--> statement-breakpoint
CREATE TABLE `block_services_services` (
	`id` text PRIMARY KEY NOT NULL,
	`block_id` text NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`title` text,
	`description` text,
	`parent_id` text
);
--> statement-breakpoint
CREATE TABLE `block_services_services_cta` (
	`id` text PRIMARY KEY NOT NULL,
	`parent_id` text,
	`sort` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`title` text,
	`link` text
);
--> statement-breakpoint
CREATE TABLE `block_services_services_image` (
	`id` text PRIMARY KEY NOT NULL,
	`parent_id` text,
	`parent_type` text NOT NULL,
	`file_id` text NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`alt_override` text,
	`crop` text,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `broken_links` (
	`id` text PRIMARY KEY NOT NULL,
	`path` text NOT NULL,
	`hit_count` integer DEFAULT 1 NOT NULL,
	`referrer` text,
	`ignored` integer DEFAULT false NOT NULL,
	`suggestion` text,
	`suggested_at` integer,
	`first_seen_at` integer NOT NULL,
	`last_seen_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `broken_links_path_idx` ON `broken_links` (`path`);--> statement-breakpoint
CREATE INDEX `broken_links_hits_idx` ON `broken_links` (`hit_count`);--> statement-breakpoint
CREATE TABLE `collection_types` (
	`id` text PRIMARY KEY NOT NULL,
	`name_singular` text NOT NULL,
	`name_plural` text NOT NULL,
	`slug` text NOT NULL,
	`description` text,
	`icon` text,
	`options` text,
	`sort` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `collection_types_slug_unique` ON `collection_types` (`slug`);--> statement-breakpoint
CREATE TABLE `collection_pages` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`deleted_by` text,
	`title` text NOT NULL,
	`slug` text,
	`status` text NOT NULL,
	`author` text,
	`sort` integer DEFAULT 0 NOT NULL,
	`parent_id` text,
	`last_modified_by` text,
	`meta_title` text,
	`meta_description` text,
	`og_title` text,
	`og_description` text,
	`canonical_url` text,
	`noindex` integer DEFAULT false,
	`content` text,
	`excerpt` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `collection_pages_slug_unique` ON `collection_pages` (`slug`);--> statement-breakpoint
CREATE TABLE `collection_pages_featured_image` (
	`id` text PRIMARY KEY NOT NULL,
	`parent_id` text,
	`parent_type` text NOT NULL,
	`file_id` text NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`alt_override` text,
	`crop` text,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `collection_pages_og_image` (
	`id` text PRIMARY KEY NOT NULL,
	`parent_id` text,
	`parent_type` text NOT NULL,
	`file_id` text NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`alt_override` text,
	`crop` text,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `collection_posts` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`deleted_by` text,
	`title` text NOT NULL,
	`slug` text,
	`status` text NOT NULL,
	`author` text,
	`sort` integer DEFAULT 0 NOT NULL,
	`parent_id` text,
	`last_modified_by` text,
	`meta_title` text,
	`meta_description` text,
	`og_title` text,
	`og_description` text,
	`canonical_url` text,
	`noindex` integer DEFAULT false,
	`content` text,
	`excerpt` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `collection_posts_slug_unique` ON `collection_posts` (`slug`);--> statement-breakpoint
CREATE TABLE `collection_posts_featured_image` (
	`id` text PRIMARY KEY NOT NULL,
	`parent_id` text,
	`parent_type` text NOT NULL,
	`file_id` text NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`alt_override` text,
	`crop` text,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `collection_posts_og_image` (
	`id` text PRIMARY KEY NOT NULL,
	`parent_id` text,
	`parent_type` text NOT NULL,
	`file_id` text NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`alt_override` text,
	`crop` text,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `collection_products` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`deleted_by` text,
	`title` text NOT NULL,
	`slug` text,
	`status` text NOT NULL,
	`author` text,
	`sort` integer DEFAULT 0 NOT NULL,
	`parent_id` text,
	`last_modified_by` text,
	`description` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `collection_products_slug_unique` ON `collection_products` (`slug`);--> statement-breakpoint
CREATE TABLE `files` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`mime_type` text NOT NULL,
	`size` integer,
	`path` text NOT NULL,
	`url` text NOT NULL,
	`hash` text,
	`width` integer,
	`height` integer,
	`original_path` text,
	`original_url` text,
	`edits` text,
	`previous_copies` text,
	`alt` text,
	`title` text,
	`description` text,
	`author` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`deleted_by` text
);
--> statement-breakpoint
CREATE INDEX `files_name_idx` ON `files` (`name`);--> statement-breakpoint
CREATE INDEX `files_mime_type_idx` ON `files` (`mime_type`);--> statement-breakpoint
CREATE INDEX `files_created_at_idx` ON `files` (`created_at`);--> statement-breakpoint
CREATE INDEX `files_hash_idx` ON `files` (`hash`);--> statement-breakpoint
CREATE TABLE `global_types` (
	`id` text PRIMARY KEY NOT NULL,
	`name_singular` text NOT NULL,
	`name_plural` text NOT NULL,
	`slug` text NOT NULL,
	`description` text,
	`icon` text,
	`data_type` text NOT NULL,
	`options` text,
	`sort` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `global_types_slug_unique` ON `global_types` (`slug`);--> statement-breakpoint
CREATE TABLE `global_categories` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`deleted_by` text,
	`title` text NOT NULL,
	`slug` text,
	`status` text DEFAULT 'published' NOT NULL,
	`author` text,
	`sort` integer DEFAULT 0 NOT NULL,
	`parent_id` text,
	`last_modified_by` text,
	`description` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `global_categories_slug_unique` ON `global_categories` (`slug`);--> statement-breakpoint
CREATE TABLE `global_categories_image` (
	`id` text PRIMARY KEY NOT NULL,
	`parent_id` text,
	`parent_type` text NOT NULL,
	`file_id` text NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`alt_override` text,
	`crop` text,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `global_details` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`deleted_by` text,
	`last_modified_by` text,
	`email` text,
	`address` text,
	`footerText` text
);
--> statement-breakpoint
CREATE TABLE `global_details_social_media` (
	`id` text PRIMARY KEY NOT NULL,
	`global_id` text NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`title` text,
	`url` text,
	`parent_id` text
);
--> statement-breakpoint
CREATE TABLE `global_faq` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`deleted_by` text,
	`title` text NOT NULL,
	`slug` text,
	`status` text DEFAULT 'published' NOT NULL,
	`author` text,
	`sort` integer DEFAULT 0 NOT NULL,
	`parent_id` text,
	`last_modified_by` text,
	`answer` text NOT NULL,
	`featured` integer DEFAULT false
);
--> statement-breakpoint
CREATE UNIQUE INDEX `global_faq_slug_unique` ON `global_faq` (`slug`);--> statement-breakpoint
CREATE TABLE `global_menus` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`deleted_by` text,
	`title` text NOT NULL,
	`slug` text,
	`status` text DEFAULT 'published' NOT NULL,
	`author` text,
	`sort` integer DEFAULT 0 NOT NULL,
	`parent_id` text,
	`last_modified_by` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `global_menus_slug_unique` ON `global_menus` (`slug`);--> statement-breakpoint
CREATE TABLE `global_menus_items` (
	`id` text PRIMARY KEY NOT NULL,
	`global_id` text NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`label` text,
	`url` text,
	`target` text,
	`parent_id` text
);
--> statement-breakpoint
CREATE TABLE `global_product_categories` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`deleted_by` text,
	`title` text NOT NULL,
	`slug` text,
	`status` text DEFAULT 'published' NOT NULL,
	`author` text,
	`sort` integer DEFAULT 0 NOT NULL,
	`parent_id` text,
	`last_modified_by` text,
	`description` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `global_product_categories_slug_unique` ON `global_product_categories` (`slug`);--> statement-breakpoint
CREATE TABLE `global_submissions` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`deleted_by` text,
	`title` text NOT NULL,
	`slug` text,
	`status` text DEFAULT 'published' NOT NULL,
	`author` text,
	`sort` integer DEFAULT 0 NOT NULL,
	`parent_id` text,
	`last_modified_by` text,
	`subject` text NOT NULL,
	`name` text NOT NULL,
	`email` text NOT NULL,
	`phone` text,
	`inquiry_status` text DEFAULT 'new',
	`message` text NOT NULL,
	`source` text,
	`notes` text
);
--> statement-breakpoint
CREATE UNIQUE INDEX `global_submissions_slug_unique` ON `global_submissions` (`slug`);--> statement-breakpoint
CREATE TABLE `junction_posts_categories` (
	`id` text PRIMARY KEY NOT NULL,
	`collection_id` text NOT NULL,
	`target_id` text NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`inverse_sort` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `junction_products_category` (
	`id` text PRIMARY KEY NOT NULL,
	`collection_id` text NOT NULL,
	`target_id` text NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`inverse_sort` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `mail_events` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer,
	`driver` text NOT NULL,
	`to_address` text NOT NULL,
	`subject` text NOT NULL,
	`body_text` text,
	`body_html` text,
	`status` text NOT NULL,
	`message_id` text,
	`error_message` text,
	`attempts` integer DEFAULT 1,
	`user_id` text
);
--> statement-breakpoint
CREATE INDEX `mail_events_status_idx` ON `mail_events` (`status`,`created_at`);--> statement-breakpoint
CREATE INDEX `mail_events_to_idx` ON `mail_events` (`to_address`);--> statement-breakpoint
CREATE INDEX `mail_events_created_at_idx` ON `mail_events` (`created_at`);--> statement-breakpoint
CREATE TABLE `redirects` (
	`id` text PRIMARY KEY NOT NULL,
	`from_path` text NOT NULL,
	`to_path` text NOT NULL,
	`status_code` integer DEFAULT 301 NOT NULL,
	`is_active` integer DEFAULT true NOT NULL,
	`source` text DEFAULT 'manual' NOT NULL,
	`hit_count` integer DEFAULT 0 NOT NULL,
	`last_hit_at` integer,
	`created_by` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `redirects_from_path_idx` ON `redirects` (`from_path`);--> statement-breakpoint
CREATE INDEX `redirects_to_path_idx` ON `redirects` (`to_path`);--> statement-breakpoint
CREATE TABLE `revisions` (
	`id` text PRIMARY KEY NOT NULL,
	`entity_type` text NOT NULL,
	`entity_id` text NOT NULL,
	`data` text NOT NULL,
	`created_by` text,
	`token_id` text,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `revisions_entity_idx` ON `revisions` (`entity_type`,`entity_id`,`created_at`);--> statement-breakpoint
CREATE INDEX `revisions_created_at_idx` ON `revisions` (`created_at`);--> statement-breakpoint
CREATE TABLE `search_index` (
	`id` text PRIMARY KEY NOT NULL,
	`entity_type` text NOT NULL,
	`entity_name` text NOT NULL,
	`entity_id` text NOT NULL,
	`locale` text,
	`title` text,
	`searchable_text` text NOT NULL,
	`status` text,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `search_index_entity_unique_idx` ON `search_index` (`entity_type`,`entity_name`,`entity_id`,`locale`);--> statement-breakpoint
CREATE INDEX `search_index_entity_idx` ON `search_index` (`entity_type`,`entity_name`);--> statement-breakpoint
CREATE INDEX `search_index_locale_idx` ON `search_index` (`locale`);--> statement-breakpoint
CREATE INDEX `search_index_status_updated_idx` ON `search_index` (`status`,`updated_at`);--> statement-breakpoint
CREATE TABLE `sessions` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`token` text NOT NULL,
	`expires_at` text NOT NULL,
	`ip_address` text,
	`user_agent` text,
	`impersonated_by` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `settings` (
	`key` text PRIMARY KEY NOT NULL,
	`value` text NOT NULL,
	`description` text,
	`category` text NOT NULL,
	`source` text DEFAULT 'user' NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `taggables` (
	`id` text PRIMARY KEY NOT NULL,
	`tag_id` text NOT NULL,
	`taggable_type` text NOT NULL,
	`taggable_id` text NOT NULL,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE INDEX `taggables_tag_id_idx` ON `taggables` (`tag_id`);--> statement-breakpoint
CREATE INDEX `taggables_taggable_type_idx` ON `taggables` (`taggable_type`);--> statement-breakpoint
CREATE INDEX `taggables_taggable_id_idx` ON `taggables` (`taggable_id`);--> statement-breakpoint
CREATE INDEX `taggables_composite_idx` ON `taggables` (`taggable_type`,`taggable_id`);--> statement-breakpoint
CREATE INDEX `taggables_unique_idx` ON `taggables` (`tag_id`,`taggable_type`,`taggable_id`);--> statement-breakpoint
CREATE TABLE `tags` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`slug` text NOT NULL,
	`scope` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`deleted_at` integer,
	`deleted_by` text
);
--> statement-breakpoint
CREATE INDEX `tags_name_idx` ON `tags` (`name`);--> statement-breakpoint
CREATE INDEX `tags_slug_idx` ON `tags` (`slug`);--> statement-breakpoint
CREATE INDEX `tags_scope_idx` ON `tags` (`scope`);--> statement-breakpoint
CREATE UNIQUE INDEX `tags_name_scope_unique_idx` ON `tags` (`name`,`scope`);--> statement-breakpoint
CREATE TABLE `users` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`name` text,
	`email_verified` integer DEFAULT 0,
	`image` text,
	`role` text,
	`banned` integer DEFAULT 0,
	`ban_reason` text,
	`ban_expires` integer NOT NULL,
	`preferences` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `users_email_unique` ON `users` (`email`);--> statement-breakpoint
CREATE INDEX `users_email_idx` ON `users` (`email`);--> statement-breakpoint
CREATE INDEX `users_role_idx` ON `users` (`role`);--> statement-breakpoint
CREATE TABLE `verifications` (
	`id` text PRIMARY KEY NOT NULL,
	`identifier` text NOT NULL,
	`value` text NOT NULL,
	`expires_at` text NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
