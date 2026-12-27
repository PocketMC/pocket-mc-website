export type RatingSummary = {
	average: number;
	totalVotes: number;
	fourFiveShare: number;
	source: string;
	sourceUrl: string;
	breakdown: { stars: number; count: number }[];
};

export type UserReview = {
	id: string;
	author: string;
	channel: string;
	source: string;
	date: string;
	displayDate: string;
	quote: string;
	tag: string;
	note?: string;
};

export const ratingSummary: RatingSummary = {
	average: 4.61,
	totalVotes: 23,
	fourFiveShare: 100,
	source: 'Discord #reviews',
	sourceUrl: 'https://discord.gg/mWdMr8Mc2m',
	breakdown: [
		{ stars: 5, count: 14 },
		{ stars: 4, count: 9 },
		{ stars: 3, count: 0 },
		{ stars: 2, count: 0 },
		{ stars: 1, count: 0 }
	]
};

export const userReviews: UserReview[] = [
	{
		id: 'aweonasium-modded',
		author: '_aweonasium',
		channel: '#general-chat',
		source: 'Discord',
		date: '2026-08-16',
		displayDate: 'Aug 2026',
		quote:
			"Helped a tech illiterate friend run our modded server with PocketMC, everything went smoothly and this program is the only reason why. 10/10! I also love the constant activity of the devs. It's got a lot of effort behind it and it shows",
		tag: 'Ease of Use'
	},
	{
		id: 'nengu-linux-update',
		author: 'nengu_eruwai_hengu',
		channel: '#general-chat',
		source: 'Discord',
		date: '2026-12-05',
		displayDate: 'Dec 2026',
		quote:
			'I use Linux saw the brand new update it was great I forgot to tell you a few weeks ago but nice job you guys really put effort in your work I have to respect that.',
		tag: 'Linux'
	},
	{
		id: 'nengu-resource-usage',
		author: 'nengu_eruwai_hengu',
		channel: '#general-chat',
		source: 'Discord',
		date: '2026-08-10',
		displayDate: 'Aug 2026',
		quote:
			'Pocket mc take 1.2% of my CPU and 0.7 ram squid server takes 5gb of ram and 70% CPU running without any players',
		tag: 'Performance',
		note: 'User-reported observation, not an official benchmark.'
	},
	{
		id: 'alex-remote-control',
		author: '_.0.alex.0._',
		channel: '#general-chat',
		source: 'Discord',
		date: '2026-08-20',
		displayDate: 'Aug 2026',
		quote: 'I gotta say tho I LOVE the fact that you can remotely control your server',
		tag: 'Remote Control'
	},
	{
		id: 'alex-potential',
		author: '_.0.alex.0._',
		channel: '#feature-requests',
		source: 'Discord',
		date: '2026-08-20',
		displayDate: 'Aug 2026',
		quote: 'I can absolutely see the potential in the app and I would love to see it grow!',
		tag: 'Community'
	},
	{
		id: 'rezir-app',
		author: 'rezir7982',
		channel: '#general-chat',
		source: 'Discord',
		date: '2026-10-18',
		displayDate: 'Oct 2026',
		quote: 'Waiting for the full linux version. its a great app btw kind of what I was looking for',
		tag: 'Community'
	},
	{
		id: 'finn-feedback',
		author: 'finn._1',
		channel: '#troubleshoot',
		source: 'Discord',
		date: '2026-09-25',
		displayDate: 'Sep 2026',
		quote: 'thats alright, i like what guys are making!!! please keep working on it !',
		tag: 'Community'
	},
	{
		id: 'nobodyereally-support',
		author: 'nobodyereally',
		channel: '#ticket-0016',
		source: 'Discord',
		date: '2026-10-13',
		displayDate: 'Oct 2026',
		quote: 'thank you for very fast response',
		tag: 'Support'
	},
	{
		id: 'thelegendofgamez-reliability',
		author: 'thelegendofgamez',
		channel: '#general-chat',
		source: 'Discord',
		date: '2026-11-11',
		displayDate: 'Nov 2026',
		quote: 'Everything works fine for me',
		tag: 'Reliability'
	},
	{
		id: 'thelegendofgamez-thanks',
		author: 'thelegendofgamez',
		channel: '#general-chat',
		source: 'Discord',
		date: '2026-12-12',
		displayDate: 'Dec 2026',
		quote: 'tysm for making this',
		tag: 'Community'
	}
];
