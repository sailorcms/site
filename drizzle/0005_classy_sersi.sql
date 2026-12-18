CREATE TABLE `block_contact_form` (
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
	`points` text,
	`subject` text,
	`submit_label` text,
	`success_title` text,
	`success_text` text,
	`audience` text DEFAULT 'everyone'
);
--> statement-breakpoint
ALTER TABLE `global_submissions` ADD `company` text;