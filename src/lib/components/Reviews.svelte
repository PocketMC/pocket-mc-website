<script lang="ts">
	import { ratingSummary, userReviews } from '$lib/data/reviews';
	import { reveal } from '$lib/reveal';

	const maxCount = Math.max(...ratingSummary.breakdown.map((row) => row.count), 1);

	function starFill(index: number, average: number): number {
		const raw = Math.min(Math.max(average - index, 0), 1);
		return Math.round(raw * 100);
	}
</script>

<section id="reviews" class="section">
	<span class="cross start"></span>
	<span class="cross end"></span>

	<div class="page">
		<div class="section-head" use:reveal>
			<span class="kicker">Community</span>
			<h2>What Users Are Saying</h2>
			<p class="lead">
				Verified poll ratings and verbatim feedback from players and server admins in our Discord community.
			</p>
		</div>

		<div class="wire summary-card" use:reveal>
			<div class="score-col">
				<div class="score-row">
					<span class="score-num">{ratingSummary.average.toFixed(2)}</span>
					<span class="score-denom">/ 5.0</span>
				</div>
				<div
					class="stars"
					role="img"
					aria-label="Rated {ratingSummary.average.toFixed(2)} out of 5 stars from {ratingSummary.totalVotes} votes"
				>
					{#each [0, 1, 2, 3, 4] as idx (idx)}
						{@const pct = starFill(idx, ratingSummary.average)}
						<span class="star" aria-hidden="true">
							<svg width="16" height="16" viewBox="0 0 24 24" class="star-bg">
								<path
									d="M12 2.5l2.92 5.91 6.53.95-4.72 4.6 1.11 6.5L12 17.39l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z"
									fill="currentColor"
								/>
							</svg>
							<span class="star-fg" style="width: {pct}%">
								<svg width="16" height="16" viewBox="0 0 24 24">
									<path
										d="M12 2.5l2.92 5.91 6.53.95-4.72 4.6 1.11 6.5L12 17.39l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.5z"
										fill="currentColor"
									/>
								</svg>
							</span>
						</span>
					{/each}
				</div>
				<p class="score-meta">
					<strong>{ratingSummary.fourFiveShare}%</strong> rated 4 to 5 stars ({ratingSummary.totalVotes} votes)
				</p>
				<a
					class="source-link"
					href={ratingSummary.sourceUrl}
					target="_blank"
					rel="noopener noreferrer"
				>
					Source: {ratingSummary.source}
				</a>
			</div>

			<div class="breakdown-col" aria-label="Rating breakdown">
				{#each ratingSummary.breakdown as row (row.stars)}
					{@const width = Math.round((row.count / maxCount) * 100)}
					{@const share = Math.round((row.count / ratingSummary.totalVotes) * 100)}
					<div class="bar-row">
						<span class="bar-label mono">{row.stars} star{row.stars === 1 ? '' : 's'}</span>
						<div class="bar-track" aria-hidden="true">
							<div class="bar-fill" style="width: {width}%"></div>
						</div>
						<span class="bar-count mono">{row.count} ({share}%)</span>
					</div>
				{/each}
			</div>
		</div>

		<div class="wire reviews-grid" use:reveal={{ stagger: true }}>
			{#each userReviews as review (review.id)}
				<article class="review-card">
					<div class="review-head">
						<div class="author-meta">
							<h3 class="author">{review.author}</h3>
							<span class="meta-line">
								{review.source} {review.channel} · <time datetime={review.date}>{review.displayDate}</time>
							</span>
						</div>
						<span class="tag">{review.tag}</span>
					</div>
					<blockquote class="quote">
						<p>"{review.quote}"</p>
					</blockquote>
					{#if review.note}
						<p class="review-note">{review.note}</p>
					{/if}
				</article>
			{/each}
		</div>

		<div class="reviews-note" use:reveal>
			<p>
				<strong>Methodology:</strong> Star counts come directly from the pinned Discord <code>#reviews</code> poll with bot seed and maintainer reactions excluded ({ratingSummary.totalVotes} valid 1 to 5 star votes). Written quotes are verbatim excerpts from PocketMC community messages.
				<a href={ratingSummary.sourceUrl} target="_blank" rel="noopener noreferrer">Join Discord</a> to leave your own review.
			</p>
		</div>
	</div>
</section>

<style>
	.page {
		padding-bottom: 72px;
	}

	.summary-card {
		display: grid;
		grid-template-columns: minmax(240px, 320px) 1fr;
		margin-bottom: 16px;
	}

	.score-col {
		display: flex;
		flex-direction: column;
		gap: 8px;
		padding: 24px;
		background: var(--card);
	}

	.score-row {
		display: flex;
		align-items: baseline;
		gap: 6px;
	}

	.score-num {
		font-size: 40px;
		font-weight: 700;
		line-height: 1;
		letter-spacing: -0.03em;
		color: var(--fg);
		font-variant-numeric: tabular-nums;
	}

	.score-denom {
		font-size: 16px;
		color: var(--dim);
		font-variant-numeric: tabular-nums;
	}

	.stars {
		display: inline-flex;
		align-items: center;
		gap: 3px;
		margin-top: 2px;
	}

	.star {
		position: relative;
		width: 16px;
		height: 16px;
		display: inline-block;
	}

	.star-bg {
		color: var(--border);
		display: block;
	}

	.star-fg {
		position: absolute;
		top: 0;
		left: 0;
		height: 100%;
		overflow: hidden;
		color: var(--fg);
	}

	.star-fg svg {
		display: block;
	}

	.score-meta {
		font-size: 13px;
		line-height: 1.5;
		color: var(--muted-fg);
		margin-top: 4px;
	}

	.score-meta strong {
		color: var(--fg);
		font-weight: 600;
	}

	.source-link {
		font-size: 12px;
		color: var(--dim);
		text-decoration: underline;
		text-decoration-color: var(--border);
		text-underline-offset: 3px;
		width: fit-content;
	}

	.source-link:hover {
		color: var(--fg);
		text-decoration-color: var(--fg);
	}

	.breakdown-col {
		display: flex;
		flex-direction: column;
		justify-content: center;
		gap: 10px;
		padding: 24px 28px;
		background: var(--bg);
	}

	.bar-row {
		display: grid;
		grid-template-columns: 64px 1fr 78px;
		align-items: center;
		gap: 12px;
	}

	.bar-label {
		font-size: 12px;
		color: var(--muted-fg);
		font-variant-numeric: tabular-nums;
	}

	.bar-track {
		height: 8px;
		border-radius: 999px;
		background: var(--secondary);
		border: 1px solid var(--border);
		overflow: hidden;
	}

	.bar-fill {
		height: 100%;
		border-radius: 999px;
		background: var(--fg);
	}

	.bar-count {
		font-size: 12px;
		color: var(--dim);
		text-align: right;
		font-variant-numeric: tabular-nums;
		white-space: nowrap;
	}

	.reviews-grid {
		grid-template-columns: repeat(2, 1fr);
	}

	.review-card {
		display: flex;
		flex-direction: column;
		gap: 14px;
		padding: 22px;
		background: var(--bg);
		min-width: 0;
	}

	.review-head {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 10px;
	}

	.author-meta {
		display: flex;
		flex-direction: column;
		gap: 3px;
		min-width: 0;
	}

	.author {
		font-size: 14.5px;
		font-weight: 600;
		color: var(--fg);
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.meta-line {
		font-size: 12px;
		color: var(--dim);
		line-height: 1.4;
	}

	.tag {
		padding: 2px 8px;
		border-radius: 999px;
		border: 1px solid var(--border);
		background: var(--secondary);
		font-size: 11px;
		font-weight: 500;
		color: var(--chip-fg);
		white-space: nowrap;
		flex-shrink: 0;
	}

	.quote {
		margin: 0;
		flex: 1;
	}

	.quote p {
		margin: 0;
		font-size: 13.5px;
		line-height: 1.6;
		color: var(--muted-fg);
		text-wrap: pretty;
	}

	.review-note {
		margin: 0;
		font-size: 12px;
		line-height: 1.45;
		color: var(--dim);
		font-style: italic;
	}

	.reviews-note {
		margin-top: 20px;
		padding: 14px 18px;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		background: var(--card);
	}

	.reviews-note p {
		margin: 0;
		font-size: 13px;
		line-height: 1.6;
		color: var(--muted-fg);
	}

	.reviews-note strong {
		color: var(--fg);
	}

	.reviews-note code {
		font-family: var(--mono);
		font-size: 12px;
		padding: 1px 5px;
		border-radius: 5px;
		background: var(--secondary);
		color: var(--fg);
	}

	.reviews-note a {
		color: var(--fg);
		text-decoration: underline;
		text-decoration-color: var(--faint);
		text-underline-offset: 3px;
	}

	.reviews-note a:hover {
		text-decoration-color: var(--fg);
	}

	@media (max-width: 990px) {
		.page {
			padding-bottom: 48px;
		}

		.reviews-grid {
			grid-template-columns: repeat(2, 1fr);
		}
	}

	@media (max-width: 720px) {
		.summary-card {
			grid-template-columns: 1fr;
		}

		.score-col,
		.breakdown-col {
			padding: 20px 18px;
		}
	}

	@media (max-width: 640px) {
		.reviews-grid {
			grid-template-columns: 1fr;
		}

		.review-card {
			padding: 18px 16px;
		}

		.bar-row {
			grid-template-columns: 56px 1fr 70px;
			gap: 10px;
		}

		.reviews-note {
			padding: 14px 16px;
		}

		.reviews-note p {
			font-size: 12.5px;
		}
	}
</style>
