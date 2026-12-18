CREATE TABLE `block_contact_form_points` (
	`id` text PRIMARY KEY NOT NULL,
	`block_id` text NOT NULL,
	`sort` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	`text` text,
	`parent_id` text
);
--> statement-breakpoint
ALTER TABLE `block_contact_form` DROP COLUMN `points`;