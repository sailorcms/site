CREATE TABLE `block_screenshot_image_dark` (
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
CREATE TABLE `block_showcase` (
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
	`eyebrow` text,
	`text` text,
	`audience` text DEFAULT 'everyone'
);
--> statement-breakpoint
CREATE TABLE `block_showcase_stops` (
	`id` text PRIMARY KEY NOT NULL,
	`block_id` text NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`label` text,
	`title` text,
	`text` text,
	`alt` text,
	`parent_id` text
);
--> statement-breakpoint
CREATE TABLE `block_showcase_stops_image` (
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
CREATE TABLE `block_showcase_stops_image_dark` (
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
ALTER TABLE `block_call_to_action` ADD `audience` text DEFAULT 'everyone';--> statement-breakpoint
ALTER TABLE `block_commands` ADD `audience` text DEFAULT 'everyone';--> statement-breakpoint
ALTER TABLE `block_features` ADD `audience` text DEFAULT 'everyone';--> statement-breakpoint
ALTER TABLE `block_highlight` ADD `audience` text DEFAULT 'everyone';--> statement-breakpoint
ALTER TABLE `block_intro` ADD `audience` text DEFAULT 'everyone';--> statement-breakpoint
ALTER TABLE `block_latest_posts` ADD `audience` text DEFAULT 'everyone';--> statement-breakpoint
ALTER TABLE `block_screenshot` ADD `audience` text DEFAULT 'everyone';--> statement-breakpoint
ALTER TABLE `block_steps` ADD `audience` text DEFAULT 'everyone';