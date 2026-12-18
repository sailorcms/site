CREATE TABLE `collection_pages_locales` (
	`id` text PRIMARY KEY NOT NULL,
	`pages_id` text NOT NULL,
	`locale` text NOT NULL,
	`updated_at` integer NOT NULL,
	`last_modified_by` text,
	`title` text NOT NULL,
	`slug` text NOT NULL,
	`status` text NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`parent_id` text,
	`meta_title` text,
	`meta_description` text,
	`og_title` text,
	`og_description` text,
	`canonical_url` text,
	`noindex` integer DEFAULT false,
	`content` text,
	`excerpt` text,
	FOREIGN KEY (`pages_id`) REFERENCES `collection_pages`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `collection_pages_locales_item_locale_unique_idx` ON `collection_pages_locales` (`pages_id`,`locale`);--> statement-breakpoint
CREATE UNIQUE INDEX `collection_pages_locales_slug_locale_unique_idx` ON `collection_pages_locales` (`slug`,`locale`);--> statement-breakpoint
CREATE TABLE `collection_posts_locales` (
	`id` text PRIMARY KEY NOT NULL,
	`posts_id` text NOT NULL,
	`locale` text NOT NULL,
	`updated_at` integer NOT NULL,
	`last_modified_by` text,
	`title` text NOT NULL,
	`slug` text NOT NULL,
	`status` text NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`parent_id` text,
	`meta_title` text,
	`meta_description` text,
	`og_title` text,
	`og_description` text,
	`canonical_url` text,
	`noindex` integer DEFAULT false,
	`content` text,
	`excerpt` text,
	FOREIGN KEY (`posts_id`) REFERENCES `collection_posts`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `collection_posts_locales_item_locale_unique_idx` ON `collection_posts_locales` (`posts_id`,`locale`);--> statement-breakpoint
CREATE UNIQUE INDEX `collection_posts_locales_slug_locale_unique_idx` ON `collection_posts_locales` (`slug`,`locale`);--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_collection_pages` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer,
	`deleted_at` integer,
	`deleted_by` text,
	`title` text,
	`slug` text,
	`status` text,
	`author` text,
	`sort` integer DEFAULT 0,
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
INSERT INTO `__new_collection_pages`("id", "created_at", "updated_at", "deleted_at", "deleted_by", "title", "slug", "status", "author", "sort", "parent_id", "last_modified_by", "meta_title", "meta_description", "og_title", "og_description", "canonical_url", "noindex", "content", "excerpt") SELECT "id", "created_at", "updated_at", "deleted_at", "deleted_by", "title", "slug", "status", "author", "sort", "parent_id", "last_modified_by", "meta_title", "meta_description", "og_title", "og_description", "canonical_url", "noindex", "content", "excerpt" FROM `collection_pages`;--> statement-breakpoint
DROP TABLE `collection_pages`;--> statement-breakpoint
ALTER TABLE `__new_collection_pages` RENAME TO `collection_pages`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE TABLE `__new_collection_posts` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer,
	`deleted_at` integer,
	`deleted_by` text,
	`title` text,
	`slug` text,
	`status` text,
	`author` text,
	`sort` integer DEFAULT 0,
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
INSERT INTO `__new_collection_posts`("id", "created_at", "updated_at", "deleted_at", "deleted_by", "title", "slug", "status", "author", "sort", "parent_id", "last_modified_by", "meta_title", "meta_description", "og_title", "og_description", "canonical_url", "noindex", "content", "excerpt") SELECT "id", "created_at", "updated_at", "deleted_at", "deleted_by", "title", "slug", "status", "author", "sort", "parent_id", "last_modified_by", "meta_title", "meta_description", "og_title", "og_description", "canonical_url", "noindex", "content", "excerpt" FROM `collection_posts`;--> statement-breakpoint
DROP TABLE `collection_posts`;--> statement-breakpoint
ALTER TABLE `__new_collection_posts` RENAME TO `collection_posts`;