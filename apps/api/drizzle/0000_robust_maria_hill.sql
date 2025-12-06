CREATE TABLE `audit_log` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text,
	`action` text NOT NULL,
	`entity` text NOT NULL,
	`entity_id` text,
	`ip_address` text,
	`user_agent` text,
	`metadata` text,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL
);
--> statement-breakpoint
CREATE INDEX `audit_user_idx` ON `audit_log` (`user_id`);--> statement-breakpoint
CREATE INDEX `audit_action_idx` ON `audit_log` (`action`);--> statement-breakpoint
CREATE INDEX `audit_entity_idx` ON `audit_log` (`entity`);--> statement-breakpoint
CREATE INDEX `audit_created_idx` ON `audit_log` (`created_at`);--> statement-breakpoint
CREATE TABLE `bookmarks` (
	`id` text PRIMARY KEY NOT NULL,
	`content_id` text NOT NULL,
	`user_id` text NOT NULL,
	`chapter_id` text,
	`title` text,
	`position` text,
	`note` text,
	`color` text DEFAULT 'yellow',
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`content_id`) REFERENCES `content`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`chapter_id`) REFERENCES `chapters`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `bookmark_content_user_idx` ON `bookmarks` (`content_id`,`user_id`);--> statement-breakpoint
CREATE INDEX `bookmark_user_idx` ON `bookmarks` (`user_id`);--> statement-breakpoint
CREATE INDEX `bookmark_content_idx` ON `bookmarks` (`content_id`);--> statement-breakpoint
CREATE INDEX `bookmark_created_idx` ON `bookmarks` (`created_at`);--> statement-breakpoint
CREATE TABLE `chapters` (
	`id` text PRIMARY KEY NOT NULL,
	`content_id` text NOT NULL,
	`title` text NOT NULL,
	`order` integer NOT NULL,
	`level` integer DEFAULT 1 NOT NULL,
	`start_position` integer,
	`end_position` integer,
	`word_count` integer,
	`estimated_read_time` integer,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`content_id`) REFERENCES `content`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `chapter_content_order_idx` ON `chapters` (`content_id`,`order`);--> statement-breakpoint
CREATE INDEX `chapter_content_idx` ON `chapters` (`content_id`);--> statement-breakpoint
CREATE TABLE `content` (
	`id` text PRIMARY KEY NOT NULL,
	`title` text NOT NULL,
	`slug` text NOT NULL,
	`description` text,
	`author` text,
	`type` text NOT NULL,
	`status` text DEFAULT 'DRAFT' NOT NULL,
	`file_key` text,
	`processed_file_key` text,
	`cover_image` text,
	`thumbnail` text,
	`word_count` integer,
	`page_count` integer,
	`estimated_read_time` integer,
	`language` text DEFAULT 'en',
	`isbn` text,
	`published_date` text,
	`publisher` text,
	`genre` text,
	`tags` text,
	`metadata` text,
	`content` text,
	`search_content` text,
	`is_public` integer DEFAULT false NOT NULL,
	`allow_download` integer DEFAULT true NOT NULL,
	`tier_required` text DEFAULT 'FREE',
	`view_count` integer DEFAULT 0 NOT NULL,
	`download_count` integer DEFAULT 0 NOT NULL,
	`rating` real,
	`rating_count` integer DEFAULT 0 NOT NULL,
	`created_by` text,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`created_by`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE UNIQUE INDEX `content_slug_unique` ON `content` (`slug`);--> statement-breakpoint
CREATE INDEX `content_slug_idx` ON `content` (`slug`);--> statement-breakpoint
CREATE INDEX `content_type_idx` ON `content` (`type`);--> statement-breakpoint
CREATE INDEX `content_status_idx` ON `content` (`status`);--> statement-breakpoint
CREATE INDEX `content_author_idx` ON `content` (`author`);--> statement-breakpoint
CREATE INDEX `content_genre_idx` ON `content` (`genre`);--> statement-breakpoint
CREATE INDEX `content_public_idx` ON `content` (`is_public`);--> statement-breakpoint
CREATE INDEX `content_tier_idx` ON `content` (`tier_required`);--> statement-breakpoint
CREATE INDEX `content_created_by_idx` ON `content` (`created_by`);--> statement-breakpoint
CREATE INDEX `content_created_idx` ON `content` (`created_at`);--> statement-breakpoint
CREATE TABLE `content_ratings` (
	`id` text PRIMARY KEY NOT NULL,
	`content_id` text NOT NULL,
	`user_id` text NOT NULL,
	`rating` integer NOT NULL,
	`review` text,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`content_id`) REFERENCES `content`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `rating_content_user_idx` ON `content_ratings` (`content_id`,`user_id`);--> statement-breakpoint
CREATE INDEX `rating_content_idx` ON `content_ratings` (`content_id`);--> statement-breakpoint
CREATE INDEX `rating_user_idx` ON `content_ratings` (`user_id`);--> statement-breakpoint
CREATE TABLE `content_views` (
	`id` text PRIMARY KEY NOT NULL,
	`content_id` text NOT NULL,
	`user_id` text,
	`session_id` text,
	`ip_address` text,
	`user_agent` text,
	`referrer` text,
	`viewed_at` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`content_id`) REFERENCES `content`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `view_content_idx` ON `content_views` (`content_id`);--> statement-breakpoint
CREATE INDEX `view_user_idx` ON `content_views` (`user_id`);--> statement-breakpoint
CREATE INDEX `view_session_idx` ON `content_views` (`session_id`);--> statement-breakpoint
CREATE INDEX `view_viewed_idx` ON `content_views` (`viewed_at`);--> statement-breakpoint
CREATE TABLE `file_processing_jobs` (
	`id` text PRIMARY KEY NOT NULL,
	`content_id` text NOT NULL,
	`file_key` text NOT NULL,
	`status` text DEFAULT 'PENDING' NOT NULL,
	`error` text,
	`metadata` text,
	`started_at` integer,
	`completed_at` integer,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`content_id`) REFERENCES `content`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `file_job_content_idx` ON `file_processing_jobs` (`content_id`);--> statement-breakpoint
CREATE INDEX `file_job_status_idx` ON `file_processing_jobs` (`status`);--> statement-breakpoint
CREATE INDEX `file_job_created_idx` ON `file_processing_jobs` (`created_at`);--> statement-breakpoint
CREATE TABLE `highlights` (
	`id` text PRIMARY KEY NOT NULL,
	`content_id` text NOT NULL,
	`user_id` text NOT NULL,
	`chapter_id` text,
	`text` text NOT NULL,
	`start_position` integer NOT NULL,
	`end_position` integer NOT NULL,
	`color` text DEFAULT 'yellow',
	`note` text,
	`tags` text,
	`is_public` integer DEFAULT false NOT NULL,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`content_id`) REFERENCES `content`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`chapter_id`) REFERENCES `chapters`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `highlight_content_user_idx` ON `highlights` (`content_id`,`user_id`);--> statement-breakpoint
CREATE INDEX `highlight_user_idx` ON `highlights` (`user_id`);--> statement-breakpoint
CREATE INDEX `highlight_content_idx` ON `highlights` (`content_id`);--> statement-breakpoint
CREATE INDEX `highlight_chapter_idx` ON `highlights` (`chapter_id`);--> statement-breakpoint
CREATE INDEX `highlight_public_idx` ON `highlights` (`is_public`);--> statement-breakpoint
CREATE INDEX `highlight_created_idx` ON `highlights` (`created_at`);--> statement-breakpoint
CREATE TABLE `progress` (
	`id` text PRIMARY KEY NOT NULL,
	`content_id` text NOT NULL,
	`user_id` text NOT NULL,
	`chapter_id` text,
	`progress` real DEFAULT 0 NOT NULL,
	`position` text,
	`time_spent` integer DEFAULT 0 NOT NULL,
	`words_read` integer DEFAULT 0 NOT NULL,
	`completed` integer DEFAULT false NOT NULL,
	`started_at` integer DEFAULT (unixepoch()) NOT NULL,
	`last_read_at` integer DEFAULT (unixepoch()) NOT NULL,
	`completed_at` integer,
	FOREIGN KEY (`content_id`) REFERENCES `content`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`chapter_id`) REFERENCES `chapters`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE INDEX `progress_content_user_idx` ON `progress` (`content_id`,`user_id`);--> statement-breakpoint
CREATE INDEX `progress_user_idx` ON `progress` (`user_id`);--> statement-breakpoint
CREATE INDEX `progress_content_idx` ON `progress` (`content_id`);--> statement-breakpoint
CREATE INDEX `progress_completed_idx` ON `progress` (`completed`);--> statement-breakpoint
CREATE INDEX `progress_last_read_idx` ON `progress` (`last_read_at`);--> statement-breakpoint
CREATE TABLE `rate_limits` (
	`identifier` text PRIMARY KEY NOT NULL,
	`endpoint` text NOT NULL,
	`attempt_count` integer DEFAULT 0 NOT NULL,
	`last_attempt` integer DEFAULT (unixepoch()) NOT NULL,
	`reset_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `sessions` (
	`id` text PRIMARY KEY NOT NULL,
	`user_id` text NOT NULL,
	`refresh_token` text NOT NULL,
	`device_info` text,
	`ip_address` text,
	`user_agent` text,
	`expires_at` integer NOT NULL,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	`last_used_at` integer DEFAULT (unixepoch()) NOT NULL,
	FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `session_user_idx` ON `sessions` (`user_id`);--> statement-breakpoint
CREATE INDEX `session_refresh_token_idx` ON `sessions` (`refresh_token`);--> statement-breakpoint
CREATE INDEX `session_expires_idx` ON `sessions` (`expires_at`);--> statement-breakpoint
CREATE TABLE `users` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`username` text NOT NULL,
	`password_hash` text NOT NULL,
	`first_name` text,
	`last_name` text,
	`avatar` text,
	`role` text DEFAULT 'USER' NOT NULL,
	`tier` text DEFAULT 'FREE' NOT NULL,
	`email_verified` integer DEFAULT false NOT NULL,
	`email_verification_token` text,
	`password_reset_token` text,
	`password_reset_expires` integer,
	`stripe_customer_id` text,
	`preferences` text,
	`last_login_at` integer,
	`created_at` integer DEFAULT (unixepoch()) NOT NULL,
	`updated_at` integer DEFAULT (unixepoch()) NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `users_email_unique` ON `users` (`email`);--> statement-breakpoint
CREATE UNIQUE INDEX `users_username_unique` ON `users` (`username`);--> statement-breakpoint
CREATE INDEX `user_email_idx` ON `users` (`email`);--> statement-breakpoint
CREATE INDEX `user_username_idx` ON `users` (`username`);--> statement-breakpoint
CREATE INDEX `user_stripe_idx` ON `users` (`stripe_customer_id`);--> statement-breakpoint
CREATE INDEX `user_created_idx` ON `users` (`created_at`);