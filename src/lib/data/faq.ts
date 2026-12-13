export type FaqItem = {
	id: string;
	category: string;
	question: string;
	answer: string[];
	code?: string;
	menuPath?: string[];
};

export const faqItems: FaqItem[] = [
	{
		id: 'multiplayer-remote',
		category: 'Networking & Access',
		question: 'How do my friends join the server, and how can I manage it remotely?',
		answer: [
			'PocketMC supports remote access for both gaming and administration without router configuration:',
			'1. For Players (Joining Minecraft): Use the built-in Playit.gg tunnel agent. It routes your local port to a public address (for example, example.playit.gg). Friends can paste this address directly into their Minecraft multiplayer menu to connect instantly.',
			'2. For Admins (Managing Remotely): Enable the Remote Control Dashboard in settings. This hosts a secure, password-protected web panel accessible over LAN or over the internet via Playit.gg HTTPS or Cloudflare Quick Tunnels. You can open the dashboard URL directly on your phone or tablet by scanning the displayed QR code.'
		]
	},
	{
		id: 'lan-same-network',
		category: 'Networking & Access',
		question: 'Why can’t friends on my home Wi-Fi join using my LAN IP?',
		answer: [
			'Make sure your host machine’s Windows Firewall is allowing incoming connections on Minecraft’s port (Java: 25565, Bedrock: 19132).',
			'If your network profile in Windows is set to "Public Network", Windows Firewall will block connections from other devices on your local network. Change your Wi-Fi or Ethernet connection profile to "Private Network" in Windows Settings.'
		],
		menuPath: ['Windows Settings', 'Network & Internet', 'Network Profile', 'Private']
	},
	{
		id: 'static-public-ip-port-forward',
		category: 'Networking & Access',
		question: 'Can I use traditional router port forwarding and a static public IP with PocketMC?',
		answer: [
			'Yes. While PocketMC includes built-in Playit.gg and Cloudflare Quick Tunnels so you do not need to port forward, traditional router port forwarding works directly out of the box.',
			'If you forward port 25565 (or your custom instance port) in your home router to your local machine IP, players can connect using your static public IP or custom domain directly.'
		]
	},
	{
		id: 'playit-tunneling',
		category: 'Networking & Access',
		question: 'How does Playit.gg tunneling work? Do I need to configure port forwarding?',
		answer: [
			'Zero router configuration or port forwarding is required. PocketMC features an integrated Playit.gg agent setup wizard.',
			'Once linked, it automatically provisions background agent processes, maps local ports (Java 25565, Bedrock 19132, Geyser, PocketMine, and Simple Voice Chat), and creates public addresses for your players.'
		]
	},
	{
		id: 'remote-control-tunnel-duration',
		category: 'Networking & Access',
		question: 'Why does my Cloudflare Quick Tunnel remote control URL change when I restart PocketMC?',
		answer: [
			'Cloudflare Quick Tunnels generate temporary, ephemeral URLs designed for quick, zero-config access without signing into a Cloudflare account.',
			'Whenever PocketMC or the remote control tunnel restarts, a fresh secure URL is generated.',
			'If you want a permanent custom URL for your web panel, you can use Playit.gg tunnels with a custom domain or access the panel directly via your local network LAN address.'
		]
	},
	{
		id: 'discord-remote-alerts',
		category: 'Networking & Access',
		question: 'How do I link PocketMC with Discord to receive server alerts and remote commands?',
		answer: [
			'Join the official PocketMC Discord server, head to the #bot-commands channel, and type /link.',
			'The bot will generate a pairing token. Click "Connect Desktop App" or paste the token into your PocketMC Remote Control settings to link your account.',
			'Once paired, you will receive real-time direct messages for server startup, shutdown, crash warnings, and automated backup status.'
		],
		menuPath: ['Settings', 'Remote Control', 'Discord Integration']
	},
	{
		id: 'admin-privileges',
		category: 'Installation & Security',
		question: 'Does PocketMC require Windows administrator privileges?',
		answer: [
			'No. PocketMC runs entirely in standard user-space and installs per-user. It downloads Adoptium JRE runtimes locally and maps isolated instance directories without requiring administrative elevation or polluting your Windows system environment variables.'
		]
	},
	{
		id: 'dotnet-runtime',
		category: 'Installation & Security',
		question: 'Why does PocketMC still ask me to install .NET after installing .NET 8 Desktop Runtime?',
		answer: [
			'PocketMC for Windows is built with .NET 8. Starting with <strong>v1.9.11</strong>, official installer releases are self-contained and bundle all required .NET 8 runtimes automatically. In earlier framework-dependent releases (v1.9.10 and older), the Windows .NET host checks for three distinct shared frameworks:',
			'1. <code>Microsoft.NETCore.App</code>: Core runtime execution engine and standard base class libraries.',
			'2. <code>Microsoft.WindowsDesktop.App</code>: Windows Presentation Foundation (WPF) desktop user interface controls.',
			'3. <code>Microsoft.AspNetCore.App</code>: Web server libraries powering PocketMC\'s embedded local REST API and remote dashboard pairing.',
			'Installing only the .NET Desktop Runtime provides <code>Microsoft.NETCore.App</code> and <code>Microsoft.WindowsDesktop.App</code>, but leaves out <code>Microsoft.AspNetCore.App</code>. Because PocketMC integrates an embedded Kestrel service for remote management, Windows stops and prompts for the missing ASP.NET Core framework.',
			'To resolve this, download and install the latest <strong>ASP.NET Core Runtime 8 (Windows x64)</strong> from the official Microsoft download portal: <a href="https://dotnet.microsoft.com/en-us/download/dotnet/8.0" target="_blank" rel="noopener noreferrer">https://dotnet.microsoft.com/en-us/download/dotnet/8.0</a>. You do not need the exact 8.0.0 build mentioned in the dialog; any newer servicing release of .NET 8 (such as 8.0.12 or newer) satisfies the dependency.',
			'To check which frameworks are currently installed on your computer, open PowerShell or Command Prompt and run the command below. Verify that both <code>Microsoft.WindowsDesktop.App</code> and <code>Microsoft.AspNetCore.App</code> appear under version 8.'
		],
		code: 'dotnet --list-runtimes'
	},
	{
		id: 'smart-app-control',
		category: 'Installation & Security',
		question: 'Why does Windows 11 Smart App Control block the PocketMC installer?',
		answer: [
			'Windows 11 Smart App Control (SAC) is an AI-powered security layer designed to block applications and binaries that lack verified digital signatures or established reputation in Microsoft\'s cloud catalog.',
			'Unlike Microsoft Defender SmartScreen (which offers a clickable "More info" bypass option), Smart App Control blocks unrecognized software unconditionally at the operating system level, with no standard per-app exception or whitelist dialog.',
			'PocketMC is an open-source project. Because community builds may not carry an expensive commercial EV code-signing certificate, Smart App Control flags the installer as untrusted.',
			'Always ensure you download PocketMC exclusively from official sources, such as our official GitHub Releases (<a href="https://github.com/PocketMC/pocket-mc-windows/releases" target="_blank" rel="noopener noreferrer">https://github.com/PocketMC/pocket-mc-windows/releases</a>) or the pocketmc.github.io website. Check the releases page for newly signed builds or status notices.',
			'Note that Smart App Control evaluates binaries across the entire system. Neither Microsoft Winget nor extracting the portable ZIP archive is guaranteed to bypass Smart App Control if the binaries are blocked by policy.',
			'Per official Microsoft documentation, Smart App Control operates globally in one of three modes: On, Evaluation, or Off. Disabling Smart App Control globally reduces protection for all applications on your PC and is a serious security trade-off, not a routine fix. Additionally, depending on your Windows build and update state, turning Smart App Control off may be permanent until a clean Windows 11 reinstallation or full system reset.',
			'For full guidance on Smart App Control behavior and policies, refer to the <a href="https://support.microsoft.com/en-us/windows/what-is-smart-app-control-285ea03d-fa10-4cd6-9499-503760814724" target="_blank" rel="noopener noreferrer">official Microsoft Smart App Control documentation</a>.'
		],
		menuPath: ['Windows Security', 'App & browser control', 'Smart App Control settings']
	},
	{
		id: 'windows-publisher',
		category: 'Installation & Security',
		question: 'Why does Windows SmartScreen warn about an unknown publisher?',
		answer: [
			'Microsoft Defender SmartScreen displays a warning titled "Windows protected your PC" when launching newly published or less common executable files that have not yet accumulated cloud reputation.',
			'Unlike Windows 11 Smart App Control (which blocks unverified applications outright without an override), SmartScreen allows you to proceed. Click "More info" on the dialog banner, verify the publisher and application details, and select "Run anyway" to start the installer.',
			'PocketMC is 100% free and open-source under the MIT license. You can inspect the complete source code, build scripts, and release checksums on GitHub at any time.'
		],
		menuPath: ['More info', 'Run anyway']
	},
	{
		id: 'startup-troubleshooting',
		category: 'Installation & Security',
		question: 'PocketMC won’t open or closes immediately. How can I fix it?',
		answer: [
			'If PocketMC terminates immediately upon launch or does not display its main window, follow these progressive diagnostic steps:',
			'1. Check for runtime dialogs (v1.9.10 and earlier or source builds): v1.9.11+ releases are self-contained and bundle all required .NET 8 runtimes. On older framework-dependent builds, if Windows displays a missing framework error, install ASP.NET Core Runtime 8 (x64) as described in the .NET runtime guide above.',
			'2. Verify installed .NET runtimes (v1.9.10 and earlier): Open PowerShell and run <code>dotnet --list-runtimes</code> to ensure both <code>Microsoft.WindowsDesktop.App 8.x</code> and <code>Microsoft.AspNetCore.App 8.x</code> are present on your system.',
			'3. Check Task Manager for lingering processes: Press <kbd>Ctrl</kbd> + <kbd>Shift</kbd> + <kbd>Esc</kbd>, inspect the Processes and Details tabs for any background <code>PocketMC.exe</code> (or <code>PocketMC.Desktop.exe</code> in older builds) or Java processes holding instance locks, and end them.',
			'4. Restart your PC: A system reboot clears temporary file locks, unbinds stale loopback sockets, and completes any pending Windows runtime registrations.',
			'5. Reinstall using the official installer: Download the latest setup installer from GitHub Releases and run it. Reinstalling refreshes the desktop application binaries in <code>%LOCALAPPDATA%\\Programs\\PocketMC</code> without deleting your servers, worlds, plugins, or configurations.',
			'6. Inspect Windows Event Viewer: If PocketMC closes silently with no visible message, open Event Viewer (press <kbd>Win</kbd> + <kbd>R</kbd>, type <code>eventvwr.msc</code>, and hit Enter). Navigate to <strong>Windows Logs › Application</strong> and check for Error events with Source <code>.NET Runtime</code> or <code>Application Error</code> at the crash timestamp to view the stack trace.',
			'7. Contact PocketMC Support: If the issue persists, gather your Windows version (run <code>winver</code>), PocketMC version, and the Event Viewer error log. Join our <a href="https://discord.gg/mWdMr8Mc2m" target="_blank" rel="noopener noreferrer">Discord community</a> or open an issue on the <a href="https://github.com/PocketMC/pocket-mc-windows/issues" target="_blank" rel="noopener noreferrer">GitHub repository</a> for assistance.'
		],
		menuPath: ['Windows Logs', 'Application', '.NET Runtime / Application Error']
	},
	{
		id: 'ai-privacy',
		category: 'Installation & Security',
		question: 'Are my server logs shared with third-party AI systems?',
		answer: [
			'Only if you explicitly configure an AI provider and request a log summary.',
			'PocketMC pre-processes and sanitizes all logs locally (automatically scrubbing IP addresses, player emails, and personal info) before sending them to your provider of choice (Google Gemini, OpenAI, Claude, Mistral, Groq, or local Ollama).'
		]
	},
	{
		id: 'java-runtimes',
		category: 'Runtimes & Compatibility',
		question: 'Do I need to install Java or PHP on my computer beforehand?',
		answer: [
			'No. PocketMC manages all runtimes locally. It automatically provisions the correct Adoptium Java version (Java 8, 11, 17, 21, or 25) based on your Minecraft server type and version.',
			'For Bedrock PocketMine-MP servers, it installs an app-local, optimized PHP 8.2 PM5 runtime automatically.'
		]
	},
	{
		id: 'bedrock-crossplay',
		category: 'Gameplay & Engines',
		question: 'Can Bedrock (console/mobile) players join a Java server managed by PocketMC?',
		answer: [
			'Yes. PocketMC supports automatic GeyserMC and Floodgate setup during server creation for supported Java server loaders (Paper, Fabric).',
			'It also scans your mod and plugin folders to verify cross-play status and displays active cross-play indicators on your dashboard.'
		]
	},
	{
		id: 'import-worlds',
		category: 'Gameplay & Engines',
		question: 'Can I import existing worlds or custom Bedrock add-ons?',
		answer: [
			'Yes. You can import existing world folders directly, place custom JAR files, or ingest Bedrock .mcpack, .mcaddon, and world .zip files.',
			'PocketMC automatically parses manifests, maps dependency requirements, and registers packs.'
		]
	},
	{
		id: 'manual-mods-installation',
		category: 'Gameplay & Engines',
		question: 'Can I add or paste custom mods directly into the mods folder?',
		answer: [
			'Yes. You can paste custom .jar mod files directly into your server instance’s mods folder via your file manager.',
			'Ensure the mods you install match your exact server loader (Fabric, Forge, NeoForge) and Minecraft version. Some client-only mods (such as visual HUDs or minimaps) will crash dedicated servers if placed in the server mods directory.'
		]
	},
	{
		id: 'curseforge-api-key',
		category: 'Gameplay & Engines',
		question: 'How do I resolve "No compatible version found" or API errors when downloading CurseForge modpacks?',
		answer: [
			'Most CurseForge modpacks are packaged specifically for Minecraft client launchers rather than dedicated servers.',
			'If you encounter API errors, you can download the server pack .zip directly from CurseForge in your browser and import it locally into PocketMC using the Import option, or reset your free CurseForge API key in Settings.'
		],
		menuPath: ['Settings', 'Integrations', 'CurseForge API Key']
	},
	{
		id: 'bedrock-addons-order',
		category: 'Gameplay & Engines',
		question: 'How does PocketMC handle Bedrock resource packs and behavior packs?',
		answer: [
			'PocketMC automatically extracts, validates manifests, and registers both Behavior Packs and Resource Packs when you import .mcaddon, .mcpack, or .zip files.',
			'Packs are applied to your valid_known_packs.json and instance configuration automatically so players on console or mobile download the required textures upon joining.'
		]
	},
	{
		id: 'storage-backups',
		category: 'Storage & Safety',
		question: 'Where are my server files stored and how secure are the backups?',
		answer: [
			'All server files are stored 100% locally on your machine in the root folder you choose.',
			"PocketMC's built-in backup engine locks active servers using RCON save-holding before copying, skips lock files like session.lock to avoid write conflicts, and offers secure, OAuth-based replication directly to Google Drive, Dropbox, and OneDrive."
		]
	},
	{
		id: 'sleep-mode',
		category: 'System & Performance',
		question: 'Will my server stay online if my Windows PC goes to sleep?',
		answer: [
			'PocketMC includes native Windows power integration that automatically prevents your PC from entering sleep mode while any Minecraft server instance is actively running.',
			'Once all servers are stopped, standard Windows power saving behaviors resume immediately.'
		]
	},
	{
		id: 'autostart-system-boot',
		category: 'System & Performance',
		question: 'Can PocketMC start my Minecraft servers automatically when the computer boots up?',
		answer: [
			'Yes. You can enable "Start with Windows" in PocketMC Settings, and set individual server instances to "Auto-Start with PocketMC" in their respective instance settings.',
			'For dedicated headless servers, PocketMC can be scheduled via Windows Task Scheduler to initiate at system startup even before desktop login.'
		],
		menuPath: ['Instance Settings', 'General', 'Auto-Start Server']
	},
	{
		id: 'console-copy-logs',
		category: 'System & Performance',
		question: 'How do I export or share server console logs if my server crashes?',
		answer: [
			'You can highlight and copy text directly from the live console, or go to Settings > Diagnostics and click "Generate Bundle".',
			'PocketMC automatically compiles your crash logs into a sanitized .zip file with all passwords, tokens, and personal IP addresses redacted so you can safely share it on Discord or GitHub for support.'
		],
		menuPath: ['Settings', 'Diagnostics', 'Generate Bundle']
	}
];

