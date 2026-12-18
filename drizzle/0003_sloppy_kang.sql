CREATE TABLE `block_call_to_action` (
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
	`text` text,
	`primary_label` text,
	`primary_link` text,
	`secondary_label` text,
	`secondary_link` text
);
--> statement-breakpoint
CREATE TABLE `block_commands` (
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
	`footnote` text
);
--> statement-breakpoint
CREATE TABLE `block_commands_commands` (
	`id` text PRIMARY KEY NOT NULL,
	`block_id` text NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`command` text,
	`description` text,
	`parent_id` text
);
--> statement-breakpoint
CREATE TABLE `block_highlight` (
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
	`code` text,
	`link_label` text,
	`link` text
);
--> statement-breakpoint
CREATE TABLE `block_intro` (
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
	`primary_label` text,
	`primary_link` text,
	`secondary_label` text,
	`secondary_link` text,
	`commands` text,
	`note` text
);
--> statement-breakpoint
CREATE TABLE `block_screenshot` (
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
	`alt` text,
	`caption` text
);
--> statement-breakpoint
CREATE TABLE `block_screenshot_image` (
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
CREATE TABLE `block_steps` (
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
	`eyebrow` text
);
--> statement-breakpoint
CREATE TABLE `block_steps_samples` (
	`id` text PRIMARY KEY NOT NULL,
	`block_id` text NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`caption` text,
	`code` text,
	`parent_id` text
);
--> statement-breakpoint
CREATE TABLE `block_steps_steps` (
	`id` text PRIMARY KEY NOT NULL,
	`block_id` text NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`title` text,
	`text` text,
	`parent_id` text
);
--> statement-breakpoint
ALTER TABLE `block_features` ADD `eyebrow` text;--> statement-breakpoint
ALTER TABLE `block_latest_posts` ADD `eyebrow` text;