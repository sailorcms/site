CREATE TABLE `global_menus_locales` (
	`id` text PRIMARY KEY NOT NULL,
	`menus_id` text NOT NULL,
	`locale` text NOT NULL,
	`updated_at` integer NOT NULL,
	`last_modified_by` text,
	`title` text NOT NULL,
	`slug` text NOT NULL,
	`status` text DEFAULT 'published' NOT NULL,
	`author` text,
	`sort` integer DEFAULT 0 NOT NULL,
	`parent_id` text,
	`text` text,
	`small_print` text,
	FOREIGN KEY (`menus_id`) REFERENCES `global_menus`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE UNIQUE INDEX `global_menus_locales_item_locale_unique_idx` ON `global_menus_locales` (`menus_id`,`locale`);--> statement-breakpoint
CREATE UNIQUE INDEX `global_menus_locales_slug_locale_unique_idx` ON `global_menus_locales` (`slug`,`locale`);--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_global_menus` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer,
	`deleted_at` integer,
	`deleted_by` text,
	`title` text,
	`slug` text,
	`status` text DEFAULT 'published',
	`author` text,
	`sort` integer DEFAULT 0,
	`parent_id` text,
	`last_modified_by` text,
	`text` text,
	`small_print` text
);
--> statement-breakpoint
INSERT INTO `__new_global_menus`("id", "created_at", "updated_at", "deleted_at", "deleted_by", "title", "slug", "status", "author", "sort", "parent_id", "last_modified_by") SELECT "id", "created_at", "updated_at", "deleted_at", "deleted_by", "title", "slug", "status", "author", "sort", "parent_id", "last_modified_by" FROM `global_menus`;--> statement-breakpoint
DROP TABLE `global_menus`;--> statement-breakpoint
ALTER TABLE `__new_global_menus` RENAME TO `global_menus`;--> statement-breakpoint
PRAGMA foreign_keys=ON;