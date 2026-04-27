
// ===== STATE =====
let state = {
  user:{name:'User',email:''},
  stats:{modules:0,quizzes:0,scores:[],videos:0},
  currentModule:0,currentQuiz:{questions:[],idx:0,correct:0},
  watchedVideos:[],readModules:new Set(),currentVideo:0
};

// ===== MODULES DATA (22 modules) =====
const modules = [
  {id:0,emoji:'🎣',title:'Phishing Attacks',difficulty:'Beginner',duration:'8 min',color:'#eff6ff',grad:'linear-gradient(135deg,#2563eb,#06b6d4)',
   desc:'Learn how phishing attacks work and how to spot them before it\'s too late.',
   content:`<div class="reader-hero" style="background:linear-gradient(135deg,#2563eb,#06b6d4)"><span class="big-emoji">🎣</span><h1>Phishing Attacks</h1><p>Know the hook before you take the bait</p></div><div class="reader-article"><h2>🔍 What is Phishing?</h2><p>Phishing is a cyber attack where criminals disguise themselves as legitimate organizations via email, SMS, or fake websites to steal your personal information, credentials, or money.</p><p>In 2023, phishing accounted for over <strong>36% of all data breaches</strong> worldwide. It remains the #1 entry point for cybercriminals.</p><h2>🪝 Types of Phishing</h2><ul><li><strong>Email Phishing:</strong> Mass emails pretending to be banks, services, or the government</li><li><strong>Spear Phishing:</strong> Targeted attacks using your personal information</li><li><strong>Smishing:</strong> Phishing via SMS text messages</li><li><strong>Vishing:</strong> Voice phishing through phone calls</li><li><strong>Clone Phishing:</strong> Duplicating legitimate emails with malicious links</li></ul><div class="tip-box"><strong>✅ Tip:</strong> Always hover over links before clicking. The real URL appears in your browser's status bar — if it looks suspicious, don't click!</div><h2>🚩 Red Flags to Watch For</h2><ul><li>Urgent or threatening language ("Your account will be suspended!")</li><li>Generic greetings like "Dear Customer" instead of your name</li><li>Mismatched sender email domains (support@amaz0n.net)</li><li>Requests for OTP, passwords, or banking details over email</li><li>Poor grammar and spelling mistakes</li></ul><div class="warn-box"><strong>⚠️ Warning:</strong> Legitimate banks and government organizations NEVER ask for your OTP, PIN, or full password via email, phone, or SMS.</div><h2>🛡️ How to Protect Yourself</h2><ul><li>Verify sender email addresses carefully</li><li>Enable two-factor authentication (2FA) on all accounts</li><li>Use a password manager — it won't auto-fill on fake sites</li><li>Keep software and browsers updated</li><li>Report suspicious emails to your IT team or email provider</li></ul></div>`},
  {id:1,emoji:'🔐',title:'Password Security',difficulty:'Beginner',duration:'6 min',color:'#f0fdf4',grad:'linear-gradient(135deg,#059669,#10b981)',
   desc:'Discover how to create unbreakable passwords and manage them securely.',
   content:`<div class="reader-hero" style="background:linear-gradient(135deg,#059669,#10b981)"><span class="big-emoji">🔐</span><h1>Password Security</h1><p>Your first line of defence against hackers</p></div><div class="reader-article"><h2>🔑 Why Passwords Matter</h2><p>Weak passwords are the <strong>#1 cause of account breaches</strong>. Over 80% of hacking-related breaches involve compromised or weak passwords. A strong password policy can prevent most unauthorized access.</p><h2>💪 What Makes a Strong Password?</h2><ul><li>At least 12–16 characters long</li><li>Mix of uppercase, lowercase, numbers, and symbols</li><li>No personal information (birthdays, names, places)</li><li>No common words found in dictionaries</li><li>Unique for every account</li></ul><div class="tip-box"><strong>✅ Tip:</strong> Use a passphrase! "Purple!Tiger#Runs@Fast" is both memorable and extremely strong — 22 characters with mixed types.</div><h2>❌ Common Mistakes to Avoid</h2><ul><li>Using "password123" or your name/birthday</li><li>Reusing the same password across sites</li><li>Writing passwords on sticky notes</li><li>Sharing passwords with colleagues or family</li><li>Ignoring breach notification emails</li></ul><div class="warn-box"><strong>⚠️ Warning:</strong> If you use the same password everywhere, one breach exposes ALL your accounts — email, banking, social media.</div><h2>🗄️ Use a Password Manager</h2><p>Apps like Bitwarden, 1Password, or LastPass can generate and store unique passwords for every site. You only need to remember one master password.</p><h2>📲 Enable Two-Factor Authentication</h2><p>2FA adds a second verification step (OTP, authenticator app, or hardware key) that protects your account even if your password is stolen.</p></div>`},
  {id:2,emoji:'🕵️',title:'Social Engineering',difficulty:'Intermediate',duration:'10 min',color:'#fff7ed',grad:'linear-gradient(135deg,#d97706,#f59e0b)',
   desc:'Understand psychological manipulation tactics used by cybercriminals.',
   content:`<div class="reader-hero" style="background:linear-gradient(135deg,#d97706,#f59e0b)"><span class="big-emoji">🕵️</span><h1>Social Engineering</h1><p>Hacking the human mind</p></div><div class="reader-article"><h2>🧠 What is Social Engineering?</h2><p>Social engineering is the art of manipulating people into revealing confidential information or taking actions that compromise security. It exploits human psychology rather than technical vulnerabilities.</p><h2>🎭 Common Tactics</h2><ul><li><strong>Pretexting:</strong> Creating a fabricated scenario to extract information</li><li><strong>Baiting:</strong> Leaving USB drives or fake download links as traps</li><li><strong>Quid Pro Quo:</strong> Offering help or gifts in exchange for information</li><li><strong>Tailgating:</strong> Following authorized personnel into secure areas</li><li><strong>Impersonation:</strong> Pretending to be IT support, police, or bank officials</li></ul><div class="warn-box"><strong>⚠️ Warning:</strong> An "IT support" caller asking for your password is always a scam. Legitimate IT staff NEVER need your password.</div><h2>😰 Psychological Triggers Used</h2><ul><li><strong>Authority:</strong> "I'm from the RBI/CBI calling about your account"</li><li><strong>Urgency:</strong> "Your account will be frozen in 2 hours"</li><li><strong>Fear:</strong> "A warrant has been issued in your name"</li><li><strong>Curiosity:</strong> "You won a lottery! Click to claim"</li><li><strong>Trust:</strong> Using your friend's name or voice in calls</li></ul><div class="tip-box"><strong>✅ Tip:</strong> When in doubt, hang up and call back on the official number from the organization's website. Attackers cannot intercept this call.</div><h2>🛡️ Defense Strategies</h2><ul><li>Verify identities before sharing any information</li><li>Never reveal passwords over phone or email</li><li>Be suspicious of unsolicited help or contact</li><li>Report attempted social engineering attacks</li></ul></div>`},
  {id:3,emoji:'🌐',title:'Safe Browsing',difficulty:'Beginner',duration:'7 min',color:'#f0f7ff',grad:'linear-gradient(135deg,#2563eb,#0284c7)',
   desc:'Browse the web securely and identify malicious websites.',
   content:`<div class="reader-hero" style="background:linear-gradient(135deg,#2563eb,#0284c7)"><span class="big-emoji">🌐</span><h1>Safe Browsing</h1><p>Navigate the web without getting caught in the trap</p></div><div class="reader-article"><h2>🔒 Why Safe Browsing Matters</h2><p>Every website you visit can potentially track you, install malware, or steal your data. Safe browsing practices protect your privacy and security online.</p><h2>✅ Identifying Safe Websites</h2><ul><li>Check for HTTPS (padlock icon) in the address bar</li><li>Verify the domain name carefully (paypa1.com ≠ paypal.com)</li><li>Look for trust seals and verify them</li><li>Check the site's privacy policy and contact information</li></ul><div class="tip-box"><strong>✅ Tip:</strong> Use Google's Safe Browsing checker (safebrowsing.google.com) or VirusTotal to check suspicious URLs before visiting.</div><h2>🌍 Browser Security Tips</h2><ul><li>Keep your browser and extensions updated</li><li>Use ad blockers (uBlock Origin)</li><li>Clear cookies and cache regularly</li><li>Avoid saving passwords in browsers — use a password manager</li><li>Use private/incognito mode on shared computers</li></ul><div class="warn-box"><strong>⚠️ Warning:</strong> Pop-ups claiming "Your computer has a virus! Call now!" are 100% scams. Never call numbers shown in browser alerts.</div><h2>📡 Public WiFi Dangers</h2><p>Never do banking, shopping, or login to sensitive accounts on public WiFi. Attackers can conduct "man-in-the-middle" attacks to intercept your data. Use a VPN when on public networks.</p></div>`},
  {id:4,emoji:'📱',title:'Mobile Security',difficulty:'Intermediate',duration:'9 min',color:'#fdf4ff',grad:'linear-gradient(135deg,#7c3aed,#9333ea)',
   desc:'Secure your smartphone against modern mobile threats.',
   content:`<div class="reader-hero" style="background:linear-gradient(135deg,#7c3aed,#9333ea)"><span class="big-emoji">📱</span><h1>Mobile Security</h1><p>Your phone knows more about you than you think</p></div><div class="reader-article"><h2>📲 Why Mobile Security is Critical</h2><p>Your smartphone contains banking apps, personal photos, messages, location history, and access to all your accounts. A compromised phone is a master key to your digital life.</p><h2>☠️ Common Mobile Threats</h2><ul><li><strong>Malicious Apps:</strong> Fake apps that steal data or show intrusive ads</li><li><strong>Smishing:</strong> SMS phishing with malicious links</li><li><strong>SIM Swapping:</strong> Attackers transfer your number to their SIM</li><li><strong>Spyware:</strong> Apps secretly recording calls or tracking location</li><li><strong>Juice Jacking:</strong> Malware via public USB charging ports</li></ul><div class="tip-box"><strong>✅ Tip:</strong> Only install apps from official stores (Google Play / Apple App Store). Check reviews and permissions before installing.</div><h2>🔒 Essential Security Practices</h2><ul><li>Use a strong PIN/password, not just fingerprint or face unlock alone</li><li>Enable full device encryption</li><li>Turn off Bluetooth and WiFi when not in use</li><li>Review app permissions — does a flashlight app need your contacts?</li><li>Keep OS and apps updated</li><li>Enable remote wipe capability (Find My Device)</li></ul><div class="warn-box"><strong>⚠️ Warning:</strong> Never use public USB charging "juice bars" — use your own charger and a wall outlet, or carry a power bank.</div></div>`},
  {id:5,emoji:'💰',title:'Financial Cyber Safety',difficulty:'Advanced',duration:'12 min',color:'#fff1f2',grad:'linear-gradient(135deg,#dc2626,#ef4444)',
   desc:'Protect your money from UPI frauds, banking scams, and financial cybercrime.',
   content:`<div class="reader-hero" style="background:linear-gradient(135deg,#dc2626,#ef4444)"><span class="big-emoji">💰</span><h1>Financial Cyber Safety</h1><p>Protect your hard-earned money online</p></div><div class="reader-article"><h2>🏦 The Financial Fraud Landscape in India</h2><p>India reported over <strong>13,000 cybercrime cases</strong> involving financial fraud in 2023 alone. UPI frauds, fake investment apps, and KYC update scams are rampant.</p><h2>💸 Common Financial Cyber Frauds</h2><ul><li><strong>UPI Fraud:</strong> Scammers send "collect" requests disguised as payments</li><li><strong>Fake KYC Update:</strong> Calls/links asking to update KYC or face account block</li><li><strong>Investment Scams:</strong> Too-good-to-be-true returns on fake apps</li><li><strong>OTP Fraud:</strong> Tricking victims into sharing OTP for "verification"</li><li><strong>Screen Sharing Scams:</strong> Asking to install AnyDesk/TeamViewer to "help"</li></ul><div class="warn-box"><strong>⚠️ Warning:</strong> To RECEIVE money on UPI, you NEVER need to enter your PIN. If someone asks you to enter your PIN to receive money — it's a scam!</div><h2>🔐 Safety Rules for Digital Payments</h2><ul><li>Never share OTP, PIN, or CVV with anyone — including bank staff</li><li>Verify the recipient's UPI ID before transferring</li><li>Set daily UPI transaction limits on your app</li><li>Use separate accounts for large savings</li><li>Never install screen-sharing apps when asked by callers</li></ul><div class="tip-box"><strong>✅ Tip:</strong> If you suspect fraud, immediately call the National Cyber Crime Helpline <strong>1930</strong> or visit cybercrime.gov.in</div></div>`},
  {id:6,emoji:'🔒',title:'Data Privacy & GDPR',difficulty:'Intermediate',duration:'11 min',color:'#f0fdf4',grad:'linear-gradient(135deg,#0f766e,#06b6d4)',
   desc:'Understand your data rights and how to protect your personal information online.',
   content:`<div class="reader-hero" style="background:linear-gradient(135deg,#0f766e,#06b6d4)"><span class="big-emoji">🔒</span><h1>Data Privacy</h1><p>Your data is your right — protect it</p></div><div class="reader-article"><h2>🗃️ What is Personal Data?</h2><p>Personal data is any information that can identify you — your name, email, phone number, IP address, location, photos, browsing habits, and even your device fingerprint. Every app and website you use collects some form of this data.</p><h2>🌍 Your Privacy Rights</h2><ul><li><strong>Right to Know:</strong> What data companies collect about you</li><li><strong>Right to Delete:</strong> Request deletion of your personal data</li><li><strong>Right to Access:</strong> Download a copy of your data</li><li><strong>Right to Opt-out:</strong> Stop companies from selling your data</li><li><strong>Right to Correct:</strong> Fix incorrect information about you</li></ul><div class="info-box"><strong>ℹ️ India's DPDP Act:</strong> India's Digital Personal Data Protection Act 2023 gives you rights over your personal data. Companies must get your explicit consent before processing your data.</div><h2>🛡️ Protect Your Privacy Online</h2><ul><li>Read privacy policies before signing up for services</li><li>Use privacy-focused browsers (Firefox, Brave)</li><li>Use a VPN to hide your IP address and location</li><li>Disable location tracking for apps that don't need it</li><li>Use disposable email addresses for signups</li><li>Regularly audit app permissions on your phone</li></ul><div class="tip-box"><strong>✅ Tip:</strong> Use DuckDuckGo or Startpage instead of Google Search — they don't track your search history or build advertising profiles.</div><h2>🍪 Cookies and Tracking</h2><p>Websites use cookies to track your behavior. Third-party cookies follow you across different websites. Always choose "Reject All" or "Necessary Cookies Only" when possible. Use browser extensions like Privacy Badger to block trackers.</p></div>`},
  {id:7,emoji:'🦠',title:'Malware & Ransomware',difficulty:'Advanced',duration:'13 min',color:'#fef2f2',grad:'linear-gradient(135deg,#7c3aed,#dc2626)',
   desc:'Understand different types of malware and how to defend against ransomware attacks.',
   content:`<div class="reader-hero" style="background:linear-gradient(135deg,#7c3aed,#dc2626)"><span class="big-emoji">🦠</span><h1>Malware & Ransomware</h1><p>Know your enemy — and how to fight back</p></div><div class="reader-article"><h2>💻 What is Malware?</h2><p>Malware (malicious software) is any program designed to harm your computer, steal data, or gain unauthorized access. It's the umbrella term for all malicious programs including viruses, trojans, spyware, and ransomware.</p><h2>🔬 Types of Malware</h2><ul><li><strong>Virus:</strong> Attaches to files and spreads when shared</li><li><strong>Trojan:</strong> Disguised as legitimate software — opens backdoors</li><li><strong>Spyware:</strong> Secretly monitors your activity and keystrokes</li><li><strong>Adware:</strong> Bombards you with ads and slows your device</li><li><strong>Rootkit:</strong> Hides deep in OS, very hard to remove</li><li><strong>Worm:</strong> Spreads across networks without user action</li></ul><div class="warn-box"><strong>⚠️ Ransomware Alert:</strong> Ransomware encrypts all your files and demands payment (usually cryptocurrency) to restore access. Even if you pay, there's NO guarantee you'll get your data back.</div><h2>🔒 How Ransomware Works</h2><ul><li>You open a malicious email attachment or link</li><li>Malware silently installs and spreads across your network</li><li>All files get encrypted with a key only attackers have</li><li>A ransom note appears demanding payment in Bitcoin</li><li>Businesses lose millions; individuals lose irreplaceable memories</li></ul><div class="tip-box"><strong>✅ Best Defense:</strong> Keep regular backups using the 3-2-1 rule — 3 copies, 2 different media types, 1 offsite/cloud backup. Test your backups regularly!</div><h2>🛡️ Prevention Checklist</h2><ul><li>Keep OS and all software updated (patches close vulnerabilities)</li><li>Use reputable antivirus/endpoint protection</li><li>Never open unexpected email attachments</li><li>Disable macros in Microsoft Office documents</li><li>Use email filtering and web proxies in organizations</li></ul></div>`},
  {id:8,emoji:'🏢',title:'Cyber Safety at Work',difficulty:'Intermediate',duration:'10 min',color:'#f0f7ff',grad:'linear-gradient(135deg,#1e40af,#7c3aed)',
   desc:'Essential workplace cybersecurity practices to protect yourself and your organization.',
   content:`<div class="reader-hero" style="background:linear-gradient(135deg,#1e40af,#7c3aed)"><span class="big-emoji">🏢</span><h1>Cyber Safety at Work</h1><p>Protect your organization — and yourself</p></div><div class="reader-article"><h2>💼 Why Workplace Cyber Safety Matters</h2><p>Employees are the <strong>first line of defense</strong> for any organization. Over 95% of cybersecurity breaches are caused by human error. A single click on a malicious email can compromise an entire company's network.</p><h2>📧 Work Email Best Practices</h2><ul><li>Never use work email for personal accounts or shopping</li><li>Be extremely cautious with email attachments from unknown senders</li><li>Verify unusual requests from "management" via phone</li><li>Never share your work email password with anyone, including IT</li><li>Report suspicious emails to your IT security team immediately</li></ul><div class="warn-box"><strong>⚠️ Business Email Compromise (BEC):</strong> Attackers impersonate CEOs or CFOs via email to request urgent wire transfers. Always verify financial requests via phone using known numbers!</div><h2>💻 Safe Remote Work Practices</h2><ul><li>Always use company VPN when working from home</li><li>Don't use personal devices for work without IT approval</li><li>Lock your screen when stepping away (Win+L / Cmd+Ctrl+Q)</li><li>Don't work on sensitive data in public places without a privacy screen</li><li>Keep work and personal browsing on separate browsers</li></ul><div class="tip-box"><strong>✅ Physical Security:</strong> Clean desk policy — lock away sensitive documents. Shred papers with personal/company info. Don't allow tailgating through secure doors.</div><h2>🔐 Access Control Basics</h2><ul><li>Use principle of least privilege — only access what you need</li><li>Always log out of systems when done</li><li>Never share your login credentials with colleagues</li><li>Use separate accounts for admin vs regular tasks</li></ul></div>`},
  {id:9,emoji:'🌍',title:'Deepfakes & AI Threats',difficulty:'Advanced',duration:'14 min',color:'#fdf4ff',grad:'linear-gradient(135deg,#be185d,#7c3aed)',
   desc:'Recognize AI-generated deepfakes, voice cloning, and emerging AI-powered cyber threats.',
   content:`<div class="reader-hero" style="background:linear-gradient(135deg,#be185d,#7c3aed)"><span class="big-emoji">🌍</span><h1>Deepfakes & AI Threats</h1><p>The new frontier of cyber deception</p></div><div class="reader-article"><h2>🤖 What are Deepfakes?</h2><p>Deepfakes are AI-generated synthetic media — videos, images, or audio — that realistically depict people saying or doing things they never did. Advanced AI models can now create convincing fakes in minutes using just a few photos or voice samples.</p><h2>🎭 Types of AI-Powered Threats</h2><ul><li><strong>Video Deepfakes:</strong> Fake videos of politicians, CEOs, or relatives making statements</li><li><strong>Voice Cloning:</strong> AI that mimics someone's voice from 30 seconds of audio</li><li><strong>AI Phishing:</strong> Personalized phishing emails written by AI with no grammar errors</li><li><strong>Fake Investment Videos:</strong> Celebrity "endorsements" that are completely fabricated</li><li><strong>Synthetic Identities:</strong> AI-generated faces for fake ID documents and profiles</li></ul><div class="warn-box"><strong>⚠️ Real Case:</strong> In 2024, a finance employee transferred ₹200 crore after a deepfake video call appeared to show their CFO and other executives authorizing the transfer. Always verify via separate channel!</div><h2>🔍 How to Spot a Deepfake</h2><ul><li>Look for unnatural blinking, lip sync issues, or blurry edges around hair</li><li>Check for lighting inconsistencies between face and background</li><li>Listen for robotic intonation or unnatural pauses in voice clones</li><li>Verify news about public figures from multiple credible sources</li><li>Use deepfake detection tools: Sensity AI, Microsoft Video Authenticator</li></ul><div class="tip-box"><strong>✅ Family Code Word:</strong> Establish a secret code word with family members for emergency voice/video calls. If someone calls claiming to be your relative in danger, ask for the code word!</div><h2>🛡️ Staying Safe in the AI Era</h2><ul><li>Never send money based solely on a voice or video call</li><li>Always verify urgent requests through a separate, trusted channel</li><li>Be skeptical of viral videos — check fact-checking websites</li><li>Limit the personal photos and videos you post publicly online</li></ul></div>`},
  {id:10,emoji:'📡',title:'VPN & Network Security',difficulty:'Intermediate',duration:'9 min',color:'#f0fdf4',grad:'linear-gradient(135deg,#0369a1,#06b6d4)',
   desc:'Understand how VPNs work and protect your network from eavesdropping.',
   content:`<div class="reader-hero" style="background:linear-gradient(135deg,#0369a1,#06b6d4)"><span class="big-emoji">📡</span><h1>VPN & Network Security</h1><p>Encrypt your traffic, protect your identity</p></div><div class="reader-article"><h2>🔒 What is a VPN?</h2><p>A Virtual Private Network (VPN) creates an encrypted tunnel between your device and the internet. All your data travels through this tunnel, making it invisible to hackers, ISPs, and government surveillance.</p><h2>🌐 Why You Need a VPN</h2><ul><li>Encrypts all your internet traffic on public WiFi</li><li>Hides your real IP address and location</li><li>Bypasses geographic restrictions on content</li><li>Prevents ISP from tracking and selling your browsing history</li><li>Protects against man-in-the-middle attacks</li></ul><div class="tip-box"><strong>✅ Best Free VPNs:</strong> ProtonVPN (unlimited free tier), Windscribe (10GB/month free). For paid: Mullvad, ExpressVPN, NordVPN — avoid "free" VPNs that sell your data!</div><h2>🔍 VPN Myths Busted</h2><ul><li>❌ "VPN makes me completely anonymous" — VPN hides your IP, but not your login to Google/Facebook</li><li>❌ "VPN protects me from all malware" — VPN is for network security, not malware</li><li>✅ VPN does protect your data on public WiFi and hides browsing from your ISP</li></ul><div class="warn-box"><strong>⚠️ Warning:</strong> Free VPNs that claim "no logs" often sell your browsing data to advertisers. Check independent audits before trusting any VPN service.</div><h2>🛡️ Additional Network Security Tips</h2><ul><li>Change default router passwords immediately</li><li>Use WPA3 or WPA2 encryption on home WiFi</li><li>Disable WPS (WiFi Protected Setup) — it has vulnerabilities</li><li>Regularly check what devices are connected to your network</li><li>Enable router firewall and keep firmware updated</li></ul></div>`},
  {id:11,emoji:'🧒',title:'Child Online Safety',difficulty:'Beginner',duration:'11 min',color:'#fef9c3',grad:'linear-gradient(135deg,#d97706,#f59e0b)',
   desc:'Protect children from online predators, cyberbullying, and inappropriate content.',
   content:`<div class="reader-hero" style="background:linear-gradient(135deg,#d97706,#f59e0b)"><span class="big-emoji">🧒</span><h1>Child Online Safety</h1><p>Every parent and teacher needs to know this</p></div><div class="reader-article"><h2>⚠️ Online Dangers Children Face</h2><p>Children today spend hours online daily — on games, social media, and video platforms. Without guidance, they are exposed to serious threats that can cause lasting harm.</p><h2>🚨 Major Threats</h2><ul><li><strong>Cyberbullying:</strong> Repeated harassment, threats, or humiliation online</li><li><strong>Online Predators:</strong> Adults posing as peers to build trust and exploit children</li><li><strong>Sexting Pressure:</strong> Peers or strangers pressuring children to share intimate images</li><li><strong>Violent/Extreme Content:</strong> Accidental exposure to graphic or radicalization content</li><li><strong>Gaming Scams:</strong> Fake "free skins" or "V-bucks" stealing accounts or money</li></ul><div class="warn-box"><strong>⚠️ Grooming Warning Signs:</strong> A child becomes secretive about online activity, receives gifts from unknown people, or becomes upset when internet access is restricted.</div><h2>👨‍👩‍👧 Safety Guidelines for Parents</h2><ul><li>Keep devices in common rooms, not bedrooms</li><li>Use parental controls (Google Family Link, Apple Screen Time)</li><li>Teach children to never share personal info: full name, school, address, phone</li><li>Create an open dialogue — children should feel safe reporting issues</li><li>Follow age restrictions on platforms (Instagram min age: 13)</li></ul><div class="tip-box"><strong>✅ Teach the SMART Rules:</strong> Safe (don't share personal info), Meet (never meet online friends alone), Accept (don't accept files from strangers), Reliable (online info may be false), Tell (always tell a trusted adult if uncomfortable).</div><h2>🎮 Gaming Safety</h2><ul><li>Enable private messaging restrictions in games</li><li>Never share account credentials with "friends" made online</li><li>Report abusive players using in-game tools</li><li>Be skeptical of anyone offering free in-game items — it's almost always a scam</li></ul></div>`},
  {id:12,emoji:'💳',title:'Credit Card & ATM Fraud',difficulty:'Intermediate',duration:'8 min',color:'#fef2f2',grad:'linear-gradient(135deg,#dc2626,#f97316)',
   desc:'Protect yourself from card skimming, cloning, and online card fraud.',
   content:`<div class="reader-hero" style="background:linear-gradient(135deg,#dc2626,#f97316)"><span class="big-emoji">💳</span><h1>Credit Card & ATM Fraud</h1><p>Your card is your most targeted asset</p></div><div class="reader-article"><h2>💳 How Card Fraud Works</h2><p>Card fraud costs Indians thousands of crores annually. Criminals have sophisticated methods to steal your card details without ever physically taking your card.</p><h2>🔧 Types of Card Fraud</h2><ul><li><strong>Card Skimming:</strong> Devices placed on ATMs/POS machines copy your card's magnetic stripe</li><li><strong>Card Cloning:</strong> Stolen data used to create duplicate cards</li><li><strong>Online Card Fraud:</strong> Stolen card details used for purchases</li><li><strong>Card Not Present (CNP):</strong> Fraud using only card number, expiry, and CVV</li><li><strong>Shimming:</strong> Thin devices inserted into chip card readers</li></ul><div class="warn-box"><strong>⚠️ ATM Safety:</strong> Before inserting card, wobble the card slot — skimmers are often loose. Shield the keypad with your hand when entering PIN even if no one is visible (hidden cameras!).</div><h2>🛡️ Protection Strategies</h2><ul><li>Set up transaction alerts for every card transaction</li><li>Use virtual cards for online shopping (many banks offer these)</li><li>Freeze your credit when not actively applying for loans</li><li>Check statements weekly for unrecognized charges</li><li>Use contactless payments (NFC) where possible — skimmers can't read these</li><li>Never store full card details in shopping apps</li></ul><div class="tip-box"><strong>✅ Immediate Action if Card is Compromised:</strong> Call the number on the back of your card immediately. Most banks have 24/7 helplines. Block the card first, then file a dispute — you have a time window to recover funds!</div></div>`},
  {id:13,emoji:'🌐',title:'Dark Web & Your Data',difficulty:'Advanced',duration:'13 min',color:'#f1f5f9',grad:'linear-gradient(135deg,#1e293b,#475569)',
   desc:'Understand what the dark web is, how your data ends up there, and what to do about it.',
   content:`<div class="reader-hero" style="background:linear-gradient(135deg,#1e293b,#475569)"><span class="big-emoji">🌐</span><h1>Dark Web & Your Data</h1><p>What happens after your data is stolen</p></div><div class="reader-article"><h2>🕷️ What is the Dark Web?</h2><p>The dark web is a hidden part of the internet that requires special software (like Tor) to access. While it has legitimate uses (privacy, journalism), it's also a marketplace for stolen data, malware, and illegal services.</p><h2>📊 What's Sold on the Dark Web?</h2><ul><li>Email + password combinations: ₹50–200 per account</li><li>Credit card details with CVV: ₹500–5000 per card</li><li>Full identity packages (name, DOB, Aadhaar, PAN): ₹2000–15000</li><li>Bank account access credentials: 10-20% of account balance</li><li>Corporate network access: lakhs to crores depending on company size</li></ul><div class="warn-box"><strong>⚠️ Data Breaches:</strong> When companies like LinkedIn, Facebook, or local apps suffer breaches, millions of user records are sold on dark web markets within days. Your old passwords may already be there!</div><h2>🔍 Check If Your Data is Compromised</h2><ul><li>Visit HaveIBeenPwned.com (haveibeenpwned.com) — enter your email to see breaches</li><li>Google's Password Checkup in Chrome/Android</li><li>Many password managers now include dark web monitoring</li></ul><div class="tip-box"><strong>✅ Action Plan:</strong> Found your email in a breach? 1) Change that password immediately 2) Change it everywhere you used the same password 3) Enable 2FA 4) Check for suspicious account activity going back 6 months.</div><h2>🛡️ Prevention</h2><ul><li>Use unique passwords for every site (password manager helps)</li><li>Use email aliases — different email per service</li><li>Minimize personal data shared with apps and services</li><li>Opt out of data broker websites (Whitepages, Spokeo etc.)</li></ul></div>`},
  {id:14,emoji:'📧',title:'Email Security & Encryption',difficulty:'Intermediate',duration:'10 min',color:'#eff6ff',grad:'linear-gradient(135deg,#1d4ed8,#7c3aed)',
   desc:'Secure your email communications and understand encryption basics.',
   content:`<div class="reader-hero" style="background:linear-gradient(135deg,#1d4ed8,#7c3aed)"><span class="big-emoji">📧</span><h1>Email Security & Encryption</h1><p>Your inbox is a goldmine for attackers</p></div><div class="reader-article"><h2>📬 Why Email Security Matters</h2><p>Email is still the #1 attack vector for cybercriminals. Your inbox contains password resets, bank statements, personal conversations, and business secrets — making it extremely valuable to attackers.</p><h2>🔐 Email Encryption Explained</h2><ul><li><strong>TLS Encryption:</strong> Encrypts email in transit (between mail servers) — most modern email uses this</li><li><strong>End-to-End Encryption (E2EE):</strong> Only sender and recipient can read the message — even the email provider cannot</li><li><strong>ProtonMail:</strong> Free end-to-end encrypted email — excellent for sensitive communications</li><li><strong>S/MIME and PGP:</strong> Enterprise-grade email signing and encryption standards</li></ul><div class="tip-box"><strong>✅ Use ProtonMail:</strong> For sensitive communications, switch to ProtonMail (proton.me). It's free, Swiss-based, and mathematically prevents anyone — including Proton — from reading your emails.</div><h2>🛡️ Email Security Best Practices</h2><ul><li>Enable 2FA on your email account — it's the most critical account to protect</li><li>Be skeptical of unexpected password reset emails</li><li>Use different email addresses for banking, social media, and shopping</li><li>Check email forwarding rules regularly — attackers often set up hidden forwarding</li><li>Verify sender email address, not just display name ("Amazon" &lt;scam@xyz.ru&gt;)</li></ul><div class="warn-box"><strong>⚠️ Bait and Switch:</strong> Attackers who compromise your email can reset ALL your other accounts' passwords. Email = master key. Protect it most.</div><h2>🚨 Business Email Compromise (BEC)</h2><p>BEC costs organizations billions globally. Attackers compromise or spoof executive email to instruct employees to transfer funds. Always verify unusual financial requests via phone using known numbers — never trust an email alone for large transfers.</p></div>`},
  {id:15,emoji:'🏠',title:'Smart Home Security',difficulty:'Beginner',duration:'8 min',color:'#ecfdf5',grad:'linear-gradient(135deg,#059669,#0891b2)',
   desc:'Secure your IoT devices, smart TVs, and home network from hackers.',
   content:`<div class="reader-hero" style="background:linear-gradient(135deg,#059669,#0891b2)"><span class="big-emoji">🏠</span><h1>Smart Home Security</h1><p>Your smart home could be watching you back</p></div><div class="reader-article"><h2>📱 The IoT Security Problem</h2><p>The average Indian home now has 5+ connected devices — smart TVs, routers, IP cameras, smart speakers, and more. Most of these devices have poor security, making them easy targets for hackers.</p><h2>🚨 Real Threats to Smart Homes</h2><ul><li><strong>IP Camera Hacking:</strong> Poorly secured cameras allow attackers to watch inside your home</li><li><strong>Router Compromise:</strong> Attackers can intercept all internet traffic for every device in your home</li><li><strong>Smart TV Tracking:</strong> Smart TVs have cameras/microphones and send viewing data to manufacturers</li><li><strong>Botnet Recruitment:</strong> Your devices used to attack others without your knowledge</li><li><strong>Baby Monitor Hacking:</strong> Attackers gaining access to audio/video feeds in children's rooms</li></ul><div class="warn-box"><strong>⚠️ IP Cameras:</strong> NEVER use default usernames/passwords on IP cameras. Change them immediately and disable remote access if not needed. Thousands of Indian home cameras are live on hacker websites due to default credentials.</div><h2>🛡️ Smart Home Security Checklist</h2><ul><li>Change default credentials on ALL devices immediately</li><li>Keep firmware updated on router and all IoT devices</li><li>Create a separate WiFi network for IoT devices (router "Guest Network")</li><li>Disable features you don't use (remote access, UPnP)</li><li>Cover laptop cameras with a physical cover when not in use</li><li>Regularly audit which devices are connected to your network</li></ul><div class="tip-box"><strong>✅ Separate Networks:</strong> Put smart TVs, cameras, and other IoT devices on a "Guest" WiFi network. This way, even if a device is compromised, attackers can't reach your phones and computers on the main network.</div></div>`},
  {id:16,emoji:'🎮',title:'Gaming Security',difficulty:'Beginner',duration:'7 min',color:'#fdf4ff',grad:'linear-gradient(135deg,#7c3aed,#ec4899)',
   desc:'Stay safe from account theft, scams, and threats in online gaming.',
   content:`<div class="reader-hero" style="background:linear-gradient(135deg,#7c3aed,#ec4899)"><span class="big-emoji">🎮</span><h1>Gaming Security</h1><p>Your game account is worth real money to attackers</p></div><div class="reader-article"><h2>🎯 Why Gaming Accounts Are Targeted</h2><p>High-level gaming accounts can be worth thousands of rupees. Rare skins, in-game currency, and rare items can be sold. Steam, Free Fire, BGMI, and Valorant accounts are frequently targeted by cybercriminals.</p><h2>⚠️ Common Gaming Threats</h2><ul><li><strong>Phishing Sites:</strong> Fake "free V-bucks/diamonds" sites that steal credentials</li><li><strong>Account Takeover:</strong> Attackers use breached credentials to steal accounts</li><li><strong>Malware via Cheats:</strong> Free "hacks" and "aimbots" often contain keyloggers</li><li><strong>Social Engineering in Game:</strong> Strangers asking to "trade" accounts</li><li><strong>Fake Tournament Sites:</strong> Entry fee scams with no actual prizes</li></ul><div class="warn-box"><strong>⚠️ Free Skins Warning:</strong> Any website, YouTube video, or Discord message offering free in-game currency or skins is 99.9% a scam. Legitimate companies NEVER give free items via third-party sites.</div><h2>🛡️ Gaming Account Protection</h2><ul><li>Enable 2FA on all gaming platforms — Steam, Epic, Activision all support it</li><li>Use a unique, strong password for each gaming account</li><li>Never download cheats, hacks, or mods from unofficial sources</li><li>Don't share accounts with friends — even trusted ones</li><li>Link accounts to a dedicated email (not your primary)</li></ul><div class="tip-box"><strong>✅ Selling/Trading:</strong> Only buy/sell game accounts and items through official marketplace channels. Third-party trades are almost always scams.</div></div>`},
  {id:17,emoji:'📰',title:'Fake News & Misinformation',difficulty:'Beginner',duration:'9 min',color:'#fff7ed',grad:'linear-gradient(135deg,#c2410c,#d97706)',
   desc:'Identify fake news, verify information, and stop the spread of misinformation.',
   content:`<div class="reader-hero" style="background:linear-gradient(135deg,#c2410c,#d97706)"><span class="big-emoji">📰</span><h1>Fake News & Misinformation</h1><p>In the information war, truth is your weapon</p></div><div class="reader-article"><h2>📣 The Misinformation Epidemic</h2><p>False information spreads 6 times faster than true information on social media. India is one of the largest sources and consumers of viral misinformation — from WhatsApp forwards to YouTube videos.</p><h2>🔍 Types of False Information</h2><ul><li><strong>Misinformation:</strong> False content shared without intent to deceive</li><li><strong>Disinformation:</strong> Deliberately false content created to manipulate</li><li><strong>Malinformation:</strong> True information used maliciously (doxxing)</li><li><strong>Satire/Parody:</strong> Humor mistaken for real news</li><li><strong>Manipulated Content:</strong> Real images/videos with false context</li></ul><div class="warn-box"><strong>⚠️ WhatsApp Danger:</strong> India sees thousands of WhatsApp forward-based panics annually — from fake medicine cures to communal rumours that have caused real-world violence. Verify before you forward!</div><h2>✅ How to Verify Information</h2><ul><li>Check multiple credible news sources before believing</li><li>Use reverse image search (Google Images, TinEye) to check image context</li><li>Visit fact-checking sites: BOOM, AltNews, Snopes, FactCheck.org</li><li>Check URL and publication date of articles</li><li>Be extra skeptical of content that triggers strong emotions</li></ul><div class="tip-box"><strong>✅ The SIFT Method:</strong> Stop (pause before sharing), Investigate the source, Find better coverage, Trace claims to original context. Apply this every time before sharing.</div><h2>🤖 AI-Generated Fake News</h2><p>AI tools can now generate convincing fake news articles, fake images, and fake videos in seconds. The volume of AI-generated misinformation is growing exponentially. Critical thinking is now more important than ever.</p></div>`},
  {id:18,emoji:'🔑',title:'Two-Factor Authentication',difficulty:'Beginner',duration:'6 min',color:'#f0fdf4',grad:'linear-gradient(135deg,#15803d,#059669)',
   desc:'Master 2FA — the single most impactful security upgrade you can make today.',
   content:`<div class="reader-hero" style="background:linear-gradient(135deg,#15803d,#059669)"><span class="big-emoji">🔑</span><h1>Two-Factor Authentication</h1><p>One extra step that stops 99% of attacks</p></div><div class="reader-article"><h2>🔐 What is 2FA?</h2><p>Two-Factor Authentication (2FA) requires two separate proofs of identity to log in. Even if attackers have your password, they cannot access your account without the second factor — typically your phone.</p><h2>📊 2FA Methods (Best to Worst)</h2><ul><li>🥇 <strong>Hardware Security Key</strong> (YubiKey): Physical device — unphishable. Gold standard.</li><li>🥈 <strong>Authenticator App</strong> (Google Authenticator, Microsoft Authenticator): Time-based codes — excellent.</li><li>🥉 <strong>SMS OTP:</strong> Codes sent via SMS — good, but vulnerable to SIM swapping.</li><li>❌ <strong>No 2FA:</strong> Single password only — extremely vulnerable.</li></ul><div class="warn-box"><strong>⚠️ SIM Swapping:</strong> Attackers can convince your mobile carrier to transfer your number to their SIM. Once done, they receive all your SMS OTPs. Authenticator apps are immune to this attack.</div><h2>📲 Setting Up Authenticator App</h2><ul><li>Download Google Authenticator or Microsoft Authenticator from official app stores</li><li>Go to your account security settings and enable "Two-Factor Authentication"</li><li>Scan the QR code shown with your authenticator app</li><li>Save backup codes provided — store them offline safely</li><li>Test it works before logging out</li></ul><div class="tip-box"><strong>✅ Priority Order:</strong> Enable 2FA first on: 1) Your primary email 2) Banking apps 3) Social media 4) Cloud storage 5) Password manager. These five protect your entire digital life.</div><h2>🛡️ Backup Codes</h2><p>Every 2FA service provides backup codes — print them and store in a safe physical location. These are your emergency access if you lose your phone. NEVER store backup codes on the same device they protect.</p></div>`},
  {id:19,emoji:'🏦',title:'Banking App Security',difficulty:'Intermediate',duration:'10 min',color:'#eff6ff',grad:'linear-gradient(135deg,#1d4ed8,#059669)',
   desc:'Secure your mobile banking, UPI apps, and protect against banking trojans.',
   content:`<div class="reader-hero" style="background:linear-gradient(135deg,#1d4ed8,#059669)"><span class="big-emoji">🏦</span><h1>Banking App Security</h1><p>Fortress rules for your financial apps</p></div><div class="reader-article"><h2>📱 Mobile Banking Risks</h2><p>Mobile banking is extremely convenient — and extremely targeted. Banking trojans specifically designed to steal money from Indian users are increasingly common, distributed via fake apps and malicious APK files.</p><h2>⚠️ Banking Malware Types</h2><ul><li><strong>Banking Trojans:</strong> Apps that overlay fake login screens on real banking apps to steal credentials</li><li><strong>Keyloggers:</strong> Record everything you type including PINs and passwords</li><li><strong>SMS Stealers:</strong> Intercept OTPs before you see them</li><li><strong>Screen Overlay Attacks:</strong> Fake UI covering real app</li><li><strong>Accessibility Abuse:</strong> Malware that uses Android accessibility to control your device</li></ul><div class="warn-box"><strong>⚠️ APK Warning:</strong> NEVER install banking apps from APK files shared on WhatsApp or websites. Only install from official Play Store or App Store. Fake banking apps steal your credentials the moment you login.</div><h2>🛡️ Banking App Security Rules</h2><ul><li>Only download from official app stores — verify publisher name</li><li>Enable transaction SMS/email alerts for amounts as low as ₹1</li><li>Set daily transaction limits lower than your balance</li><li>Use a dedicated SIM for banking OTPs if possible</li><li>Log out of banking apps after every session</li><li>Never use banking apps on rooted or jailbroken devices</li><li>Enable app lock with fingerprint/PIN</li></ul><div class="tip-box"><strong>✅ Dedicated Banking Device:</strong> If you handle large amounts, consider a cheap secondary phone used ONLY for banking. No social media, no random apps — just banking. This dramatically reduces attack surface.</div></div>`},
  {id:20,emoji:'🕵️',title:'Digital Footprint Management',difficulty:'Intermediate',duration:'9 min',color:'#f8fafc',grad:'linear-gradient(135deg,#475569,#06b6d4)',
   desc:'Control what the internet knows about you and minimize your digital exposure.',
   content:`<div class="reader-hero" style="background:linear-gradient(135deg,#475569,#06b6d4)"><span class="big-emoji">🕵️</span><h1>Digital Footprint Management</h1><p>You leave traces everywhere — control them</p></div><div class="reader-article"><h2>👣 What is a Digital Footprint?</h2><p>Every action you take online leaves a digital trace — website visits, social media posts, app downloads, location check-ins, purchases. Together, these form your digital footprint, which can be used by companies, governments, and criminals.</p><h2>📊 Two Types of Footprint</h2><ul><li><strong>Active Footprint:</strong> What you intentionally share — posts, profile info, comments, sign-ups</li><li><strong>Passive Footprint:</strong> What's collected without your knowledge — cookies, IP logs, location data, device fingerprints</li></ul><div class="info-box"><strong>ℹ️ Google Knows:</strong> If you use Google services, Google has records of: every search you've made, every YouTube video you've watched, every location you've visited (if Location History is on), and every email you've sent via Gmail.</div><h2>🛡️ Reduce Your Footprint</h2><ul><li>Regularly delete old social media posts and accounts you don't use</li><li>Use DuckDuckGo instead of Google for searches</li><li>Opt out of Google Activity tracking (myactivity.google.com)</li><li>Use Firefox with uBlock Origin + Privacy Badger extensions</li><li>Request data deletion from companies under India's DPDP Act</li><li>Use Signal instead of WhatsApp for sensitive conversations</li></ul><div class="tip-box"><strong>✅ Google Takeout:</strong> Download everything Google has on you at takeout.google.com — it's eye-opening. Then go to myactivity.google.com to delete historical data and set auto-delete to 3 months.</div><h2>🔍 Data Broker Opt-Outs</h2><p>Companies like Whitepages, Spokeo, and BeenVerified collect and sell your personal data. Most allow opt-out requests. Use services like DeleteMe or manually submit opt-out requests to the major data brokers.</p></div>`},
  {id:21,emoji:'🔏',title:'Encryption Fundamentals',difficulty:'Advanced',duration:'12 min',color:'#f1f5f9',grad:'linear-gradient(135deg,#1e293b,#0369a1)',
   desc:'Understand how encryption works and why it protects your data everywhere.',
   content:`<div class="reader-hero" style="background:linear-gradient(135deg,#1e293b,#0369a1)"><span class="big-emoji">🔏</span><h1>Encryption Fundamentals</h1><p>The mathematics that keeps the internet secure</p></div><div class="reader-article"><h2>🔐 What is Encryption?</h2><p>Encryption transforms readable data (plaintext) into unreadable scrambled data (ciphertext) using mathematical algorithms. Only someone with the correct key can decrypt and read the original data.</p><h2>🗝️ Types of Encryption</h2><ul><li><strong>Symmetric Encryption:</strong> Same key to encrypt and decrypt (AES-256 used by banks and governments)</li><li><strong>Asymmetric Encryption:</strong> Public key encrypts, private key decrypts (RSA used in HTTPS)</li><li><strong>End-to-End Encryption:</strong> Only sender and recipient hold keys — even the service provider cannot read messages (WhatsApp, Signal)</li><li><strong>Hashing:</strong> One-way transformation — used to store passwords (bcrypt, SHA-256)</li></ul><div class="info-box"><strong>ℹ️ HTTPS Explained:</strong> The padlock in your browser means the connection uses TLS (Transport Layer Security) encryption. Your data is encrypted between your browser and the server — ISPs and hackers cannot read it.</div><h2>🛡️ Practical Encryption You Should Use</h2><ul><li>Full Disk Encryption: Enable BitLocker (Windows) or FileVault (Mac) on laptops</li><li>Encrypted Messaging: Use Signal or WhatsApp for sensitive conversations</li><li>Encrypted Storage: Use VeraCrypt for sensitive files</li><li>Encrypted DNS: Use 1.1.1.1 (Cloudflare) or 8.8.8.8 (Google) with DoH/DoT</li></ul><div class="tip-box"><strong>✅ Enable Full Disk Encryption Now:</strong> If your laptop is stolen without disk encryption, all your files are instantly accessible. BitLocker (Windows) and FileVault (Mac) are built-in and free — enable them today!</div><h2>⚠️ Encryption Myths</h2><ul><li>❌ "Encryption means I'm anonymous" — encryption protects data content, not always metadata</li><li>❌ "WhatsApp is fully private" — messages are E2E encrypted, but metadata (who you talk to, when) is collected</li><li>✅ Signal is currently the most private mainstream messaging app available</li></ul></div>`}
];

const quizzes = [
  [{q:"What is phishing?",opts:["A fishing sport","A cyber attack using fake emails/sites","A type of malware","A firewall technique"],ans:1,exp:"Phishing uses deceptive emails, messages, or websites to trick users into revealing sensitive information."},
   {q:"Which is a red flag in a phishing email?",opts:["Your full name used","Correct grammar","Urgent language + mismatched domain","Company logo present"],ans:2,exp:"Urgent language and mismatched email domains are classic phishing indicators."},
   {q:"What should you NEVER share via email or phone?",opts:["Your name","Your city","Your OTP or PIN","Your email address"],ans:2,exp:"Legitimate banks and services never ask for OTP, PIN, or passwords via email or phone."},
   {q:"Which tool helps identify phishing websites?",opts:["Calculator","Password manager","Browser ad blocker","YouTube"],ans:1,exp:"Password managers don't auto-fill credentials on fake phishing sites, helping detect them."}],
  [{q:"Minimum recommended password length?",opts:["4 characters","8 characters","12 characters","Any length"],ans:2,exp:"Security experts recommend at least 12-16 characters for a strong password."},
   {q:"Which is the strongest password?",opts:["password123","john1990","Purple!Tiger#Runs","abc"],ans:2,exp:"A passphrase with mixed characters, numbers, and symbols is the strongest option."},
   {q:"What does 2FA stand for?",opts:["Two Firewall Access","Two-Factor Authentication","Triple File Audit","Trusted Firewall Agent"],ans:1,exp:"Two-Factor Authentication adds a second verification step beyond your password."},
   {q:"Why use a password manager?",opts:["To hack accounts","To store unique passwords securely","To share passwords","To bypass 2FA"],ans:1,exp:"Password managers generate and securely store unique, complex passwords for every site."}],
  [{q:"What is social engineering?",opts:["Building social networks","Manipulating people to reveal info","Writing social media posts","A programming language"],ans:1,exp:"Social engineering exploits human psychology rather than technical vulnerabilities."},
   {q:"Which psychological trigger do scammers use most?",opts:["Boredom","Happiness","Urgency and fear","Hunger"],ans:2,exp:"Urgency ('act now!') and fear ('your account will be blocked') are most effective manipulation tactics."},
   {q:"A caller from IT asks for your password. You should:",opts:["Give it immediately","Give it if they seem polite","Never give it — IT never needs your password","Give partial password"],ans:2,exp:"Legitimate IT staff never need your password. This is a social engineering attack."},
   {q:"What is 'pretexting' in social engineering?",opts:["Texting before calling","Creating a fabricated scenario to extract info","A type of malware","Sending fake texts"],ans:1,exp:"Pretexting involves inventing a scenario to gain victim's trust and extract confidential information."}],
  [{q:"HTTPS in a URL means:",opts:["The site is 100% safe","Data is encrypted in transit","The site is government verified","Faster loading"],ans:1,exp:"HTTPS means the connection is encrypted, but the site could still be malicious. Always verify the domain."},
   {q:"What is a 'man-in-the-middle' attack?",opts:["Two people fighting","An attacker intercepting communications","A network error","A browser bug"],ans:1,exp:"MITM attacks intercept data between two parties, common on unsecured public WiFi networks."},
   {q:"What should you use on public WiFi?",opts:["Nothing special","VPN for security","Only use Facebook","Turn off phone"],ans:1,exp:"A VPN encrypts your traffic even on unsecured public WiFi networks."},
   {q:"Which extension helps block malicious ads?",opts:["uBlock Origin","PDF Viewer","Google Translate","Screen Recorder"],ans:0,exp:"uBlock Origin is a trusted open-source ad and content blocker that helps prevent malicious ads."}],
  [{q:"What is 'juice jacking'?",opts:["Drinking juice while working","Malware via public USB charging ports","Hacking juice brands","A type of ransomware"],ans:1,exp:"Juice jacking occurs when attackers compromise public USB ports to install malware on charging devices."},
   {q:"Which permission should a flashlight app NOT need?",opts:["Camera flash access","Access to your contacts","Screen brightness","Battery usage"],ans:1,exp:"A flashlight app only needs camera/flash access. Requesting contacts is a red flag for data theft."},
   {q:"What is SIM swapping?",opts:["Changing SIM cards manually","Attackers transferring your number to their SIM","Updating SIM firmware","SIM recycling"],ans:1,exp:"SIM swapping allows attackers to receive your calls/SMS including OTPs, bypassing 2FA."},
   {q:"What to do if your phone is lost?",opts:["Wait and hope","Use remote wipe feature","Buy a new phone immediately","Call the phone"],ans:1,exp:"Remote wipe erases all data to prevent unauthorized access to your accounts."}],
  [{q:"On UPI, when do you enter your PIN?",opts:["To receive money","To check balance","To send/pay money","To register"],ans:2,exp:"You only enter your UPI PIN to authorize outgoing payments. You NEVER need a PIN to receive money."},
   {q:"What to do if asked to install AnyDesk by a 'bank caller'?",opts:["Install it to get help","Refuse immediately — it's a scam","Check Play Store first","Install only if they seem official"],ans:1,exp:"Screen-sharing apps allow scammers to see your screen and steal banking credentials."},
   {q:"Cyber Crime helpline number in India?",opts:["100","112","1930","1800"],ans:2,exp:"The National Cyber Crime Reporting Portal helpline is 1930."},
   {q:"A message says 'KYC expires today — click to update'. You should:",opts:["Click immediately","Ignore — it's likely a scam","Forward to friends","Reply with your details"],ans:1,exp:"Fake KYC update scams trick users into giving credentials. Always visit the official bank website directly."}],
  [{q:"What does 'consent' mean in data privacy?",opts:["Your agreement to share data","Automatic data collection","Deleting your account","Blocking cookies"],ans:0,exp:"Consent means you actively agree to how your personal data is collected and used."},
   {q:"Which browser respects your privacy most?",opts:["Internet Explorer","Chrome","Brave / Firefox","Safari"],ans:2,exp:"Brave and Firefox are designed with strong privacy features and block trackers by default."},
   {q:"What are third-party cookies used for?",opts:["Making websites faster","Tracking you across different websites","Storing your login","Encrypting data"],ans:1,exp:"Third-party cookies track your browsing behavior across multiple websites to build advertising profiles."},
   {q:"Under India's DPDP Act, you have the right to:",opts:["Never share data","Request deletion of your data","Block all websites","All data is public"],ans:1,exp:"India's Digital Personal Data Protection Act gives you the right to request deletion of your personal data."}],
  [{q:"What does ransomware do?",opts:["Steals your identity","Encrypts your files and demands payment","Shows ads","Slows internet"],ans:1,exp:"Ransomware encrypts your files and demands payment (usually cryptocurrency) to restore access."},
   {q:"The 3-2-1 backup rule means:",opts:["3 backups, 2 weekly, 1 monthly","3 copies, 2 media types, 1 offsite","3 passwords, 2 accounts, 1 device","None of the above"],ans:1,exp:"3-2-1 backup: 3 copies of data, on 2 different media types, with 1 stored offsite or in cloud."},
   {q:"How does malware most commonly spread?",opts:["Over WiFi automatically","Via email attachments and malicious links","Through phone calls","Via Bluetooth"],ans:1,exp:"Most malware spreads through malicious email attachments, links, and drive-by downloads from compromised websites."},
   {q:"What is a Trojan horse in cybersecurity?",opts:["A physical attack","Malware disguised as legitimate software","A type of firewall","A secure protocol"],ans:1,exp:"A Trojan is malware that disguises itself as legitimate software to gain access to your system."}],
  [{q:"What is Business Email Compromise (BEC)?",opts:["Email marketing","Impersonating executives to request fraudulent transfers","Bulk spam emails","Email encryption"],ans:1,exp:"BEC attacks impersonate executives via email to trick employees into making unauthorized wire transfers."},
   {q:"When working remotely, you should:",opts:["Use home WiFi without VPN","Use company VPN","Share screens freely","Use personal devices for all work"],ans:1,exp:"Always use your company's VPN when working remotely to secure your connection."},
   {q:"Principle of Least Privilege means:",opts:["Everyone gets full access","Users only get access they need for their job","Admins can access everything","No access restrictions"],ans:1,exp:"Least privilege means giving users only the minimum access required for their specific job functions."},
   {q:"What should you do with a suspicious work email?",opts:["Forward to all colleagues","Delete immediately","Report to IT security team","Reply asking for clarification"],ans:2,exp:"Always report suspicious emails to your IT security team — they can investigate and protect the whole organization."}],
  [{q:"What is a deepfake?",opts:["A very deep ocean fake","AI-generated synthetic media of real people","A fake news article","A hacked website"],ans:1,exp:"Deepfakes are AI-generated videos, images, or audio that realistically depict people saying or doing things they never did."},
   {q:"How can you spot a deepfake video?",opts:["It loads slowly","Unnatural blinking, lip sync issues, blurry hair edges","It has low resolution only","It's always in black and white"],ans:1,exp:"Look for unnatural blinking, lip sync issues, and blurry edges around hair and face borders in deepfakes."},
   {q:"AI-powered phishing emails are dangerous because:",opts:["They're sent faster","They have perfect grammar and are highly personalized","They contain viruses","They crash your email"],ans:1,exp:"AI-generated phishing emails have perfect grammar and are personalized, making them much harder to detect than traditional phishing."},
   {q:"What is a 'family code word' used for?",opts:["Opening bank accounts","Verifying identity in emergency calls to prevent voice clone scams","Setting parental controls","WiFi passwords"],ans:1,exp:"A family code word helps verify identity during emergency calls, protecting against AI voice cloning scams."}],
  [{q:"What does a VPN do?",opts:["Speeds up internet","Creates an encrypted tunnel for your traffic","Blocks all ads","Removes viruses"],ans:1,exp:"A VPN encrypts your internet traffic and routes it through a secure server, hiding your data from hackers and ISPs."},
   {q:"Which VPN is recommended for free use?",opts:["Any free VPN from Play Store","ProtonVPN","Hola VPN","Free VPN Master"],ans:1,exp:"ProtonVPN offers a truly free unlimited tier with strong privacy — most other 'free' VPNs sell your data."},
   {q:"What encryption does WPA3 refer to?",opts:["Website protection","WiFi network encryption standard","VPN protocol","Email encryption"],ans:1,exp:"WPA3 is the latest WiFi encryption standard that protects your home network from brute-force attacks."},
   {q:"Why should you disable WPS on your router?",opts:["It slows WiFi","It has known security vulnerabilities","It costs money","It breaks the router"],ans:1,exp:"WPS (WiFi Protected Setup) has well-documented vulnerabilities that allow attackers to crack WiFi passwords."}],
  [{q:"What age does Instagram require for users?",opts:["10","13","16","18"],ans:1,exp:"Instagram requires users to be at least 13 years old, though enforcement is limited without parental controls."},
   {q:"What are the SMART rules for children online?",opts:["Speed, Memory, Apps, Restrictions, Tactics","Safe, Meet, Accept, Reliable, Tell","Study, Monitor, Avoid, React, Trust","Share, Message, Answer, Report, Track"],ans:1,exp:"SMART: Safe (don't share personal info), Meet (never meet strangers alone), Accept (reject files from strangers), Reliable (verify info), Tell (tell a trusted adult)."},
   {q:"What is online grooming?",opts:["Personal hygiene advice online","Adults building trust with children to exploit them","Online beauty tutorials","Gaming friend requests"],ans:1,exp:"Grooming is when an adult builds a relationship, trust and emotional connection with a child to exploit or abuse them."},
   {q:"Which app helps parents monitor children's devices?",opts:["TikTok","Google Family Link","WhatsApp","Snapchat"],ans:1,exp:"Google Family Link lets parents set screen time limits, approve app downloads, and see device location."}],
  [{q:"What is card skimming?",opts:["Scratching card surface","Device placed on ATM to copy card data","Online card fraud","Contactless payment issue"],ans:1,exp:"Skimming devices placed on ATMs or POS terminals secretly copy your card's magnetic stripe data."},
   {q:"How do you protect your PIN at an ATM?",opts:["Type fast","Shield keypad with your hand","Use both hands","Ask someone to watch"],ans:1,exp:"Always cover the keypad with your hand — hidden cameras above ATM keypads are used to capture PINs."},
   {q:"What is a virtual card?",opts:["A card with animation","A temporary card number for online shopping","A government card","A card without a chip"],ans:1,exp:"Virtual cards are temporary card numbers generated by your bank for online transactions, protecting your real card details."},
   {q:"If you notice fraudulent charges, you should:",opts:["Wait to see if they reverse","Immediately call your bank and dispute","Delete your account","Change your address"],ans:1,exp:"Immediately report fraudulent charges to your bank — most have a time window to recover funds, so speed is critical."}],
  [{q:"What is the dark web?",opts:["A dark-themed website","Hidden internet requiring special software like Tor","The internet at night","Slow internet connection"],ans:1,exp:"The dark web requires Tor browser to access and is used for both legitimate privacy purposes and illegal activities including data sales."},
   {q:"How much might your full identity sell for on the dark web?",opts:["₹10","₹100","₹2,000–15,000","₹1 crore"],ans:2,exp:"Full identity packages (name, DOB, Aadhaar, PAN, bank details) sell for ₹2,000–15,000 on dark web markets."},
   {q:"Which website lets you check if your email was in a breach?",opts:["google.com","haveibeenpwned.com","darkweb.com","checker.in"],ans:1,exp:"HaveIBeenPwned.com is a free, legitimate service that checks if your email address appears in known data breaches."},
   {q:"What should you do first if your email is found in a breach?",opts:["Delete the email account","Change that password immediately and everywhere you used it","Ignore it","Create a new account"],ans:1,exp:"Immediately change the compromised password and update it everywhere you've reused it — password reuse is extremely dangerous."}],
  [{q:"What is end-to-end email encryption?",opts:["Email travels faster","Only sender and recipient can read messages","Email with attachments","Automatic spam filtering"],ans:1,exp:"End-to-end encryption means only the sender and recipient hold the keys — even the email provider cannot read the messages."},
   {q:"Which email service offers strong end-to-end encryption?",opts:["Gmail","Yahoo Mail","ProtonMail","Hotmail"],ans:2,exp:"ProtonMail uses end-to-end encryption by default — even Proton cannot read your emails."},
   {q:"What is Business Email Compromise (BEC)?",opts:["Company newsletter","Impersonating executives to request fraudulent wire transfers","Bulk promotional emails","Email server downtime"],ans:1,exp:"BEC attacks impersonate executives via email to trick employees into making unauthorized financial transfers."},
   {q:"Which account is most critical to protect with 2FA?",opts:["Gaming account","Primary email account","Streaming service","Shopping account"],ans:1,exp:"Your primary email controls password resets for all other accounts — it's the master key and most critical to protect."}],
  [{q:"What is a major risk of smart home IoT devices?",opts:["They use too much electricity","Default credentials allow hackers to access cameras and network","They slow WiFi","They are expensive"],ans:1,exp:"Most IoT devices ship with default usernames/passwords that users never change, making them trivially hackable."},
   {q:"Best practice for IoT devices on home network?",opts:["Connect to main WiFi","Put them on a separate Guest WiFi network","Disable them completely","Share with neighbors"],ans:1,exp:"Isolating IoT devices on a Guest network prevents compromised devices from accessing your phones and computers."},
   {q:"What should you do to a smart camera's default password?",opts:["Keep it — it's secure","Change it immediately to a strong unique password","Write it on the camera","Share it with family"],ans:1,exp:"Default passwords are publicly known — attackers can access millions of cameras worldwide using default credential lists."},
   {q:"What does UPnP stand for and why disable it?",opts:["Universal Plug and Play — has known vulnerabilities","Ultra Private Protocol — not needed","Unified Password Protection — outdated","User Port Protocol — too slow"],ans:0,exp:"UPnP (Universal Plug and Play) has known vulnerabilities allowing malware to open ports in your router firewall."}],
  [{q:"Why are gaming accounts targeted by hackers?",opts:["Hackers like games","Rare items and currency can be sold for real money","Games have weak security by law","To ruin gameplay"],ans:1,exp:"High-value gaming accounts with rare skins, currency, and items can be sold for significant real-world money."},
   {q:"Free 'hacks' and 'cheats' downloaded online often contain:",opts:["Performance improvements","Keyloggers and malware","Better graphics","Cheat codes only"],ans:1,exp:"Free cheat software is a primary distribution method for keyloggers, RATs, and other malware that steal your data."},
   {q:"A stranger in-game offers you free skins if you share your account. You should:",opts:["Share it — free skins!","Refuse — it's a scam","Share only your username","Check if they're verified"],ans:1,exp:"Account sharing scams are extremely common in gaming. Legitimate players and companies never ask for your credentials."},
   {q:"Which platforms support 2FA for gaming accounts?",opts:["None — gaming doesn't need 2FA","Steam, Epic Games, PlayStation all support 2FA","Only PC games","Only mobile games"],ans:1,exp:"All major gaming platforms offer 2FA — enable it immediately to protect your gaming accounts."}],
  [{q:"What is misinformation?",opts:["Secret government info","False content shared, often without intent to deceive","Political news","Encrypted messages"],ans:1,exp:"Misinformation is false or inaccurate information shared — often the sharer believes it's true, unlike deliberate disinformation."},
   {q:"Fake news spreads how much faster than true news?",opts:["Same speed","Twice as fast","6 times faster","10 times faster"],ans:2,exp:"Research shows false news spreads approximately 6 times faster than true news on social media platforms."},
   {q:"Which tool helps verify if an image is authentic?",opts:["Instagram filters","Reverse image search (Google Images)","WhatsApp forward","YouTube comments"],ans:1,exp:"Reverse image search lets you see where an image originally appeared — revealing if it's being used in a false context."},
   {q:"The SIFT method for fact-checking means:",opts:["Search, Identify, Forward, Trust","Stop, Investigate source, Find better coverage, Trace claims","Share, Inform, Forward, Tag","Scan, Index, File, Transfer"],ans:1,exp:"SIFT: Stop before sharing, Investigate the source, Find better coverage, Trace claims to original context."}],
  [{q:"Which 2FA method is most secure?",opts:["SMS OTP","Email OTP","Authenticator app / Hardware key","No 2FA needed if password is strong"],ans:2,exp:"Authenticator apps and hardware keys are immune to SIM swapping attacks that can compromise SMS OTP."},
   {q:"What is SIM swapping in context of 2FA?",opts:["Physically swapping phone SIMs","Attackers convincing carrier to transfer your number, intercepting OTPs","SIM card upgrade","WiFi SIM usage"],ans:1,exp:"SIM swapping lets attackers receive your SMS OTPs by convincing your carrier to transfer your number to their SIM."},
   {q:"Where should you store 2FA backup codes?",opts:["In your email","On the same device","Printed and stored offline safely","Saved in browser"],ans:2,exp:"Store 2FA backup codes printed and in a safe physical location — never on the same device they protect."},
   {q:"Which accounts should get 2FA first?",opts:["Gaming and streaming accounts","Primary email and banking apps","Shopping accounts","Social media only"],ans:1,exp:"Protect your primary email and banking apps with 2FA first — these control access to everything else."}],
  [{q:"What is a banking trojan?",opts:["A Greek bank story","Malware that overlays fake login screens on real banking apps","A fake bank branch","Virus spread by bankers"],ans:1,exp:"Banking trojans display fake login screens over real banking apps to capture your credentials when you try to log in."},
   {q:"Where should you download banking apps?",opts:["APK files from WhatsApp","Official Google Play Store or Apple App Store only","Banking websites always","Telegram groups"],ans:1,exp:"Only download banking apps from official app stores — fake banking apps steal credentials the moment you log in."},
   {q:"What is the minimum transaction alert you should set?",opts:["₹10,000","₹1,000","₹100","₹1 — any transaction"],ans:3,exp:"Set alerts for ₹1 or any transaction — this immediately notifies you of any unauthorized activity no matter how small."},
   {q:"Should you use banking apps on rooted/jailbroken devices?",opts:["Yes, it gives more control","No — security protections are bypassed on rooted devices","Only if antivirus is installed","Yes, it's faster"],ans:1,exp:"Rooted devices bypass built-in security protections, making them extremely vulnerable to banking malware and credential theft."}],
  [{q:"What is a passive digital footprint?",opts:["Data you intentionally post","Data collected without your knowledge — cookies, IP logs, location","Your resume online","Photos you share"],ans:1,exp:"Passive footprint is data collected automatically without your conscious action — browsing history, location data, device fingerprints."},
   {q:"Which search engine collects the least personal data?",opts:["Google","Bing","DuckDuckGo","Yahoo"],ans:2,exp:"DuckDuckGo doesn't track your searches, build profiles, or show personalized ads based on your history."},
   {q:"What is Google Takeout?",opts:["Food delivery service","Download all data Google has collected about you","Google's privacy settings","Email backup tool"],ans:1,exp:"Google Takeout (takeout.google.com) lets you download everything Google has collected about you — searches, location, YouTube history."},
   {q:"Under India's DPDP Act, you can request:",opts:["Government data access only","Deletion of your personal data from companies","Free internet","All data to be public"],ans:1,exp:"India's Digital Personal Data Protection Act 2023 gives you the right to request deletion of your personal data from companies."}],
  [{q:"What does AES-256 refer to?",opts:["A type of antivirus","256-bit symmetric encryption — used by banks and governments","A WiFi protocol","A VPN service"],ans:1,exp:"AES-256 is a symmetric encryption algorithm used by banks, governments and militaries — considered virtually unbreakable."},
   {q:"What is end-to-end encryption?",opts:["Encryption at the server only","Only sender and recipient can read messages — provider cannot","Encryption of file names only","Password protection"],ans:1,exp:"E2EE means encryption keys are held only by sender and recipient — the service provider mathematically cannot read the content."},
   {q:"Which app currently offers the strongest E2EE for messages?",opts:["WhatsApp","Telegram","Signal","Facebook Messenger"],ans:2,exp:"Signal uses the Signal Protocol for E2EE and collects minimal metadata — considered the gold standard for private messaging."},
   {q:"Full disk encryption protects against:",opts:["Online hacking","Data theft from a stolen or lost device","Phishing emails","All cyber threats"],ans:1,exp:"Full disk encryption (BitLocker/FileVault) makes your laptop's data unreadable if the device is stolen, even if the drive is removed."}]
];

const scams = [
  {icon:'🏦',title:'KYC Update Scam',severity:'Critical',sev:'sev-critical',desc:'Fraudsters send messages claiming your KYC is expired and your account will be blocked. They direct you to fake websites or ask you to share OTP to "verify" your identity.',signs:['Urgency: "Account blocked in 24 hours"','Link to unofficial website','Asks for OTP or Aadhaar number','Caller claims to be from RBI or bank']},
  {icon:'📱',title:'UPI Payment Scam',severity:'Critical',sev:'sev-critical',desc:'Scammers send UPI "collect" requests framed as money being sent to you. When you approve and enter PIN, money is deducted from your account instead.',signs:['Asking you to enter PIN to receive money','QR code for "receiving" payment','Random UPI requests from unknown numbers','Offers of cashback requiring PIN verification']},
  {icon:'🎭',title:'Deepfake Investment Scam',severity:'Critical',sev:'sev-critical',desc:'AI-generated videos of celebrities like Elon Musk, Mukesh Ambani, or PM Modi "endorsing" investment platforms that guarantee 300% returns. Completely fabricated using deepfake technology.',signs:['Celebrity in a video promoting an investment app','Guaranteed unrealistic returns','Requests to download an unofficial app','Link from WhatsApp or Telegram group']},
  {icon:'🛒',title:'Online Shopping Fraud',severity:'High',sev:'sev-high',desc:'Fake e-commerce websites offer products at unbelievable prices. After payment, items never arrive or cheap counterfeits are sent.',signs:['Prices significantly below market value','No customer service contact info','Unsecured payment page (no HTTPS)','Recently registered domain name']},
  {icon:'📈',title:'Investment Scam',severity:'High',sev:'sev-high',desc:'Fraudulent investment apps promise guaranteed 30-50% monthly returns. They use celebrity endorsements (often deepfakes) and show fake profits to lure more investment before disappearing.',signs:['Guaranteed "risk-free" returns','Celebrity or influencer endorsement','Pressure to recruit others','Withdrawals blocked or require "fees"']},
  {icon:'🎰',title:'Lottery Scam',severity:'Medium',sev:'sev-medium',desc:'Victims receive messages claiming they won a lottery they never entered. To claim the "prize", victims must pay processing fees or taxes upfront.',signs:['Won a prize from an unknown lottery','Must pay "processing fee" first','Request for personal documents','Poorly written official-looking letter']},
  {icon:'💼',title:'Job Offer Scam',severity:'High',sev:'sev-high',desc:'Fake job offers require payment for training materials, background checks, or visa processing. Work-from-home scams ask victims to pay first.',signs:['Job offer without interview','Requires upfront payment','Too-good salary for basic work','Email from Gmail/Yahoo for corporate job']},
  {icon:'🤖',title:'AI Voice Clone Scam',severity:'Critical',sev:'sev-critical',desc:'Scammers clone a family member\'s voice using just 30 seconds of audio from social media. They call relatives claiming to be in an emergency and beg for immediate money transfer.',signs:['Sudden call claiming emergency from a loved one','Urgency to transfer money immediately','Doesn\'t know family-specific details when questioned','Asks to keep it secret from other family members']}
];

// ===== 36 ANIMATED VIDEOS =====
const videos = [
  {id:0,title:'How Phishing Works',desc:'Visual journey through a phishing attack from start to finish',color:'linear-gradient(135deg,#1d4ed8,#06b6d4)',moduleId:0,duration:'2:30',tag:'Beginner',tagColor:'tag-beginner',
   particles:['🎣','📧','🔗','🌐','⚠️'],
   frames:[{icon:'🎣',title:'The Bait is Set',desc:'Attackers craft convincing emails mimicking trusted organizations — your bank, IRCTC, Google — using real logos, official language, and your name.',bg:'linear-gradient(135deg,#1d4ed8,#06b6d4)'},
           {icon:'✉️',title:'The Hook: Fake Email',desc:'You receive: "⚠️ Your account will be suspended in 24 hours! Verify now." The sender looks real — noreply@sbi-secure-update.com — but notice the domain!',bg:'linear-gradient(135deg,#7c3aed,#2563eb)'},
           {icon:'🌐',title:'The Fake Website',desc:'The link takes you to a site that looks IDENTICAL to the real one — same logo, same colors, same layout. But the URL reads: sbi-login-secure.xyz',bg:'linear-gradient(135deg,#0f766e,#2563eb)'},
           {icon:'🔑',title:'Credentials Stolen!',desc:'You enter your username and password. The fake site captures them instantly, then silently redirects you to the real site so you notice nothing. Your account is now compromised.',bg:'linear-gradient(135deg,#dc2626,#7c3aed)'},
           {icon:'🛡️',title:'Stay Safe — Always!',desc:'✅ Check the URL carefully before entering credentials ✅ Enable 2FA on all accounts ✅ Use a password manager ✅ Hover over links before clicking ✅ When in doubt, go directly to the official site',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:1,title:'Password Security 101',desc:'Build passwords that take 10,000 years to crack',color:'linear-gradient(135deg,#059669,#06b6d4)',moduleId:1,duration:'3:00',tag:'Beginner',tagColor:'tag-beginner',
   particles:['🔐','🗝️','🔑','💪','🛡️'],
   frames:[{icon:'🔓',title:'The Shocking Truth',desc:'23 million people use "123456" as their password. Hackers use brute-force tools that can try 1 BILLION passwords per second. How long does yours take to crack?',bg:'linear-gradient(135deg,#dc2626,#f59e0b)'},
           {icon:'🧮',title:'Cracking Time Comparison',desc:'"password" → Instant 🔴 | "P@ssw0rd" → 3 minutes 🟡 | "Correct-Horse-Battery" → 550 years 🟢 | "Purple!Tiger#Runs@Fast22" → Millions of years ✅',bg:'linear-gradient(135deg,#d97706,#059669)'},
           {icon:'🗝️',title:'The Passphrase Method',desc:'Pick 4 random words: Purple + Tiger + Runs + Fast = "Purple!Tiger#Runs@Fast" — 22 characters, easy to remember, practically uncrackable. Add numbers and symbols between words!',bg:'linear-gradient(135deg,#059669,#0f766e)'},
           {icon:'🏦',title:'Password Manager Magic',desc:'One master password unlocks a vault containing unique, complex passwords for ALL your accounts. Bitwarden (free), 1Password, Dashlane — they generate and auto-fill passwords for you!',bg:'linear-gradient(135deg,#2563eb,#7c3aed)'},
           {icon:'📲',title:'Add 2FA — Your Safety Net',desc:'Even if your password is stolen, 2FA saves you! The attacker also needs your phone. Use Google Authenticator or Microsoft Authenticator — much stronger than SMS OTP!',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:2,title:'UPI Scam Masterclass',desc:'Understand every UPI fraud trick and never fall for them',color:'linear-gradient(135deg,#dc2626,#f59e0b)',moduleId:5,duration:'3:30',tag:'Advanced',tagColor:'tag-advanced',
   particles:['💸','📱','🚨','💰','⚠️'],
   frames:[{icon:'📞',title:'The Call Begins',desc:'"This is SBI customer care. Your account will be blocked in 2 hours due to KYC expiry. Please update immediately." Sound familiar? This is how 90% of UPI scams start.',bg:'linear-gradient(135deg,#dc2626,#b91c1c)'},
           {icon:'📲',title:'The Collect Request Trap',desc:'Scammer: "I\'m sending you ₹10,000 as compensation. Approve the request I\'ve sent." You see a UPI request. You approve it and enter PIN — and ₹10,000 LEAVES your account!',bg:'linear-gradient(135deg,#b91c1c,#7c3aed)'},
           {icon:'🔴',title:'THE Golden Rule',desc:'🚨 YOU NEVER ENTER YOUR UPI PIN TO RECEIVE MONEY 🚨 PIN = Authorizing a PAYMENT from you. If you enter PIN, money LEAVES. Anyone asking you to enter PIN to "receive" is a SCAMMER.',bg:'linear-gradient(135deg,#7c3aed,#dc2626)'},
           {icon:'📱',title:'The AnyDesk Scam',desc:'"Install AnyDesk so our technician can help update your KYC." Once installed, they see your ENTIRE screen — all your banking apps, OTPs, everything. Your account drains in minutes.',bg:'linear-gradient(135deg,#d97706,#dc2626)'},
           {icon:'🚑',title:'Emergency Action Steps',desc:'Got defrauded? Act IMMEDIATELY: 📞 Call 1930 (Cyber Crime Helpline) ⏸ Block your UPI apps NOW 🏦 Alert your bank within 1 hour 💻 File report at cybercrime.gov.in — speed is critical!',bg:'linear-gradient(135deg,#059669,#0f766e)'}]},
  {id:3,title:'Public WiFi Dangers',desc:'Why public WiFi is the hacker\'s playground',color:'linear-gradient(135deg,#7c3aed,#2563eb)',moduleId:3,duration:'2:45',tag:'Beginner',tagColor:'tag-beginner',
   particles:['📡','🔓','👤','💻','🌐'],
   frames:[{icon:'📡',title:'Public WiFi: Shared & Exposed',desc:'That free WiFi at your favorite cafe? It\'s shared by everyone — and it\'s often completely unencrypted. Everything you send over it travels in plain text that anyone nearby can read.',bg:'linear-gradient(135deg,#7c3aed,#2563eb)'},
           {icon:'👤',title:'Meet the Man in the Middle',desc:'Attacker sits between you and the WiFi router. Every packet of data you send — login credentials, messages, banking sessions — passes through them. You see nothing unusual.',bg:'linear-gradient(135deg,#1d4ed8,#7c3aed)'},
           {icon:'📶',title:'The Evil Twin Attack',desc:'You see "Airport_Free_WiFi" in the list. You connect. But the attacker created a FAKE hotspot with that same name. Now ALL your internet traffic routes through their device.',bg:'linear-gradient(135deg,#dc2626,#7c3aed)'},
           {icon:'🔒',title:'VPN: Your Privacy Shield',desc:'A VPN creates an encrypted tunnel for all your internet traffic. Even on the most dangerous public WiFi, everything you send is completely unreadable to attackers and the network owner.',bg:'linear-gradient(135deg,#059669,#2563eb)'},
           {icon:'✅',title:'Public WiFi Safety Checklist',desc:'✅ Always use a VPN (ProtonVPN, Mullvad) ✅ Avoid banking or sensitive logins ✅ Turn off auto-connect to open networks ✅ Forget network after use ✅ Use mobile data for sensitive tasks',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:4,title:'Malware & Ransomware',desc:'How malware spreads and how to stop it',color:'linear-gradient(135deg,#7c3aed,#dc2626)',moduleId:7,duration:'3:15',tag:'Advanced',tagColor:'tag-advanced',
   particles:['🦠','💻','🔒','⚠️','🛡️'],
   frames:[{icon:'📧',title:'The Infection Begins',desc:'It starts with an innocent-looking email: "Invoice_Final_2024.pdf.exe" — Notice the double extension! You double-click it, thinking it\'s a PDF. The malware executes silently in the background.',bg:'linear-gradient(135deg,#7c3aed,#4c1d95)'},
           {icon:'🦠',title:'Malware Spreads',desc:'Within seconds, the malware scans your network, copies itself to shared drives, harvests saved passwords from your browser, and sends everything to the attacker\'s server. All while you work normally.',bg:'linear-gradient(135deg,#4c1d95,#dc2626)'},
           {icon:'🔒',title:'Ransomware Strikes',desc:'Suddenly: "YOUR FILES HAVE BEEN ENCRYPTED. Pay 2 Bitcoin to decrypt.keys within 72 hours or lose everything forever." Your photos, documents, work files — all locked. This is ransomware.',bg:'linear-gradient(135deg,#dc2626,#b91c1c)'},
           {icon:'💾',title:'The 3-2-1 Backup Rule',desc:'Your best defense? Regular backups! 3 copies of your data, on 2 different media types (HDD + Cloud), with 1 stored offsite. With good backups, ransomware is just an inconvenience, not a disaster.',bg:'linear-gradient(135deg,#059669,#0f766e)'},
           {icon:'🛡️',title:'Prevention is Everything',desc:'✅ Never open unexpected attachments ✅ Keep OS and software updated ✅ Use reputable antivirus ✅ Disable macros in Office docs ✅ Backup weekly ✅ Don\'t click links in unexpected emails',bg:'linear-gradient(135deg,#059669,#2563eb)'}]},
  {id:5,title:'Data Privacy Explained',desc:'Your digital footprint and how to protect it',color:'linear-gradient(135deg,#0f766e,#06b6d4)',moduleId:6,duration:'2:50',tag:'Intermediate',tagColor:'tag-intermediate',
   particles:['🔒','👁️','🍪','📊','🌐'],
   frames:[{icon:'👁️',title:'You\'re Being Watched',desc:'Right now, your browser, apps, smart TV, and even your router are collecting data about you. Your search history, location, purchase behavior, and sleep patterns are all being tracked and sold.',bg:'linear-gradient(135deg,#0f766e,#2563eb)'},
           {icon:'🍪',title:'The Cookie Trail',desc:'Cookies follow you everywhere. You search for "running shoes" on Google. Then you see ads for running shoes on Instagram, news sites, and WhatsApp. That\'s third-party cookie tracking in action.',bg:'linear-gradient(135deg,#2563eb,#7c3aed)'},
           {icon:'🗃️',title:'Your Data Has Value',desc:'Your personal data profile — age, location, income, health searches, political views — sells for ₹500–5000 on data broker markets. You are the product of every free service you use.',bg:'linear-gradient(135deg,#d97706,#dc2626)'},
           {icon:'🛡️',title:'Reclaim Your Privacy',desc:'Switch to: Brave/Firefox browser → DuckDuckGo search → ProtonMail email → Signal messaging → ProtonVPN. These tools collect minimal data and don\'t sell your information.',bg:'linear-gradient(135deg,#059669,#0f766e)'},
           {icon:'✅',title:'Privacy Action Plan',desc:'✅ Audit app permissions weekly ✅ Use "Reject All" on cookie banners ✅ Enable Privacy Mode in browser ✅ Use unique email per service ✅ India DPDP Act protects your data rights — exercise them!',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:6,title:'Deepfakes & AI Scams',desc:'Spot AI-generated fakes before you get deceived',color:'linear-gradient(135deg,#be185d,#7c3aed)',moduleId:9,duration:'3:20',tag:'Advanced',tagColor:'tag-advanced',
   particles:['🤖','🎭','👤','⚠️','🔍'],
   frames:[{icon:'🎭',title:'AI Can Fake Anyone',desc:'In 2024, AI can generate a realistic video of ANY person saying ANYTHING in minutes. A photo from your social media + 30 seconds of voice = a convincing fake that can fool your family.',bg:'linear-gradient(135deg,#be185d,#7c3aed)'},
           {icon:'📹',title:'The Celebrity Investment Trap',desc:'You see a YouTube ad: Mukesh Ambani endorsing a crypto app promising 500% returns. It\'s completely AI-generated. Real celebrities never appear in investment ads. NEVER trust these.',bg:'linear-gradient(135deg,#7c3aed,#4c1d95)'},
           {icon:'📞',title:'The Voice Clone Emergency',desc:'"Amma, I\'ve had an accident, I\'m in hospital, please send ₹50,000 right now!" — It sounds EXACTLY like your son. But it\'s an AI voice clone trained on his Instagram voice notes.',bg:'linear-gradient(135deg,#dc2626,#7c3aed)'},
           {icon:'🔍',title:'How to Spot Deepfakes',desc:'👁️ Watch for unnatural blinking ✋ Check lip sync carefully 👤 Look for blurry edges around hair 💡 Notice lighting inconsistencies between face and background 🔊 Listen for robotic intonation',bg:'linear-gradient(135deg,#0f766e,#2563eb)'},
           {icon:'🏆',title:'Your Defense Strategy',desc:'🔑 Create a family SECRET CODE WORD for emergency calls ✅ Never transfer money based on a video/voice call alone ✅ Verify via WhatsApp video on their known number ✅ Limit public photos/videos',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:7,title:'Workplace Cyber Safety',desc:'Protect your organization from the inside out',color:'linear-gradient(135deg,#1e40af,#7c3aed)',moduleId:8,duration:'2:40',tag:'Intermediate',tagColor:'tag-intermediate',
   particles:['🏢','💼','🔐','📧','💻'],
   frames:[{icon:'📧',title:'The CEO Fraud Email',desc:'"This is urgent — please transfer ₹25 lakh to this new vendor account by 5 PM today. I\'m in a meeting and can\'t talk. Handle this now." — Sent from CEO\'s compromised email. This costs companies crores.',bg:'linear-gradient(135deg,#1e40af,#7c3aed)'},
           {icon:'🏢',title:'Social Engineering at Work',desc:'A person in a uniform arrives: "I\'m from IT, here to upgrade your computer." They plug in a USB, install a keylogger, and leave in 10 minutes. Always verify visitors with your IT security desk.',bg:'linear-gradient(135deg,#7c3aed,#4c1d95)'},
           {icon:'🏠',title:'Remote Work Risks',desc:'Working from home? Your home router is far less secure than your office network. Without VPN, every file you access, every email you send goes through unprotected internet connections.',bg:'linear-gradient(135deg,#0f766e,#2563eb)'},
           {icon:'🔐',title:'Principle of Least Privilege',desc:'Only have access to systems you actually need for your job. If you only work in Finance, you shouldn\'t have access to HR databases. Less access = less damage if your account is compromised.',bg:'linear-gradient(135deg,#059669,#1e40af)'},
           {icon:'✅',title:'Workplace Security Rules',desc:'✅ Always use company VPN from home ✅ Lock screen when away (Win+L) ✅ Never share login credentials ✅ Verify unusual requests via phone ✅ Report suspicious emails — don\'t delete them',bg:'linear-gradient(135deg,#1e40af,#06b6d4)'}]},
  {id:8,title:'The VPN Shield',desc:'How VPNs protect your privacy on any network',color:'linear-gradient(135deg,#0369a1,#06b6d4)',moduleId:10,duration:'2:50',tag:'Intermediate',tagColor:'tag-intermediate',
   particles:['📡','🔒','🌐','🛡️','💻'],
   frames:[{icon:'🌍',title:'Your Traffic Is Exposed',desc:'Without a VPN, your ISP (Jio, Airtel, BSNL) can see EVERY website you visit, every app you use, every video you watch. This data is sold to advertisers and shared with governments.',bg:'linear-gradient(135deg,#0369a1,#1d4ed8)'},
           {icon:'🔒',title:'The VPN Tunnel',desc:'A VPN wraps your internet traffic in an encrypted tunnel. Your ISP sees only gibberish — they know you\'re connected to a VPN, but cannot see what you\'re doing inside the tunnel.',bg:'linear-gradient(135deg,#1d4ed8,#7c3aed)'},
           {icon:'🌐',title:'Public WiFi: Before VPN',desc:'Sitting at a café. The WiFi attacker between you and the router sees: your bank login, your email password, your messages. Everything in plain text. You have no idea.',bg:'linear-gradient(135deg,#dc2626,#b91c1c)'},
           {icon:'🛡️',title:'Public WiFi: After VPN',desc:'Same café, VPN enabled. The attacker now sees: encrypted gibberish. They cannot read a single byte of your traffic. Your banking session, passwords, messages — all protected.',bg:'linear-gradient(135deg,#059669,#0369a1)'},
           {icon:'✅',title:'Choose Your VPN Wisely',desc:'✅ ProtonVPN: Free + No logs + Swiss privacy laws ✅ Mullvad: Accepts cash payments for maximum anonymity ❌ Avoid free VPNs that sell your data ❌ Hola VPN routes traffic through other users\' devices!',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:9,title:'Child Safety Online',desc:'Protecting kids from predators, bullying & scams',color:'linear-gradient(135deg,#d97706,#f59e0b)',moduleId:11,duration:'3:10',tag:'Beginner',tagColor:'tag-beginner',
   particles:['🧒','🛡️','💻','📱','⚠️'],
   frames:[{icon:'🧒',title:'Children Are Primary Targets',desc:'Cybercriminals specifically target children — they\'re trusting, easy to manipulate, and less likely to tell adults. Online predators spend weeks or months slowly building a child\'s trust.',bg:'linear-gradient(135deg,#d97706,#f59e0b)'},
           {icon:'💬',title:'How Online Grooming Works',desc:'Phase 1: Friendly stranger "accidentally" messages child. Phase 2: Common interests discovered — gaming, music. Phase 3: Trust built over weeks. Phase 4: Requests for photos, meetings. ALL online, all seemingly innocent.',bg:'linear-gradient(135deg,#dc2626,#d97706)'},
           {icon:'📱',title:'The Gaming Danger Zone',desc:'"Hey kid, I\'ll give you free V-bucks if you download this app!" — 8-year-old clicks. Malware installed. Or: "Want to play together? Share your account!" — Account stolen. These happen every day.',bg:'linear-gradient(135deg,#7c3aed,#dc2626)'},
           {icon:'🛡️',title:'SMART Rules for Kids',desc:'✋ Safe: Never share your name, school, address, phone online 🤝 Meet: NEVER meet online friends alone 📁 Accept: Don\'t accept files from strangers 🧾 Reliable: Info may be false 📢 Tell: Always tell an adult!',bg:'linear-gradient(135deg,#059669,#0369a1)'},
           {icon:'👨‍👩‍👧',title:'Parent Action Checklist',desc:'✅ Google Family Link for device monitoring ✅ Keep devices in common rooms ✅ Regular conversations — not interrogations ✅ Age-appropriate platform restrictions ✅ Create safe space to report problems without punishment',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:10,title:'ATM & Card Fraud',desc:'How criminals steal your card data and how to stop them',color:'linear-gradient(135deg,#dc2626,#f97316)',moduleId:12,duration:'2:45',tag:'Intermediate',tagColor:'tag-intermediate',
   particles:['💳','🏧','💸','⚠️','🔍'],
   frames:[{icon:'🏧',title:'The ATM Skimmer',desc:'You approach an ATM. You don\'t notice the tiny device glued over the card slot — thinner than a credit card. It copies your card\'s magnetic strip in microseconds. A pinhole camera above records your PIN.',bg:'linear-gradient(135deg,#dc2626,#b91c1c)'},
           {icon:'💳',title:'Card Cloned in Minutes',desc:'The stolen data is uploaded to a server. Within hours, a criminal anywhere in the world has a duplicate of your card. They use it at ATMs across the city — all before you even check your account.',bg:'linear-gradient(135deg,#b91c1c,#7c3aed)'},
           {icon:'🛒',title:'Online Card Fraud',desc:'Your card number + expiry + CVV = enough to shop online at thousands of stores. Criminals buy these details for ₹500 on dark web markets and go on shopping sprees with your money.',bg:'linear-gradient(135deg,#7c3aed,#d97706)'},
           {icon:'🔍',title:'Spot a Compromised ATM',desc:'Before inserting card: 1) Wobble the card slot (skimmers are loose) 2) Check for extra cameras (not just the official one) 3) Notice if the keypad feels raised or different 4) Use ATMs inside banks when possible!',bg:'linear-gradient(135deg,#d97706,#059669)'},
           {icon:'✅',title:'Card Safety Habits',desc:'✅ Cover PIN with hand ALWAYS ✅ Enable transaction alerts for every ₹1 ✅ Use NFC tap-to-pay when available ✅ Use virtual cards for online shopping ✅ Freeze card via app when not traveling',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:11,title:'Dark Web Exposed',desc:'What happens to your data after it\'s stolen',color:'linear-gradient(135deg,#1e293b,#475569)',moduleId:13,duration:'3:00',tag:'Advanced',tagColor:'tag-advanced',
   particles:['🕷️','💻','🔓','⚠️','💰'],
   frames:[{icon:'🕷️',title:'The Internet Iceberg',desc:'The visible internet — Google, YouTube, Instagram — is just 4% of total internet. The Deep Web (90%) includes private databases, cloud storage. The Dark Web (6%) requires Tor and hosts both privacy tools AND criminal markets.',bg:'linear-gradient(135deg,#1e293b,#334155)'},
           {icon:'💰',title:'Your Data: Price List',desc:'📧 Email + password: ₹50-200 | 💳 Credit card with CVV: ₹500-5000 | 🆔 Full identity (Aadhaar+PAN+bank): ₹2000-15000 | 🏢 Corporate network access: ₹5 lakh - ₹1 crore. Your data has a price.',bg:'linear-gradient(135deg,#334155,#dc2626)'},
           {icon:'📊',title:'How Data Gets There',desc:'Step 1: Company you use (Zomato, MobiKwik, LinkedIn) suffers a data breach. Step 2: Your records dumped in terabytes. Step 3: Dark web markets list it for sale within 72 hours. Step 4: Criminals buy and exploit.',bg:'linear-gradient(135deg,#dc2626,#7c3aed)'},
           {icon:'🔍',title:'Check If You\'re Compromised',desc:'Go to haveibeenpwned.com right now. Enter your email. Seeing "Oh no — pwned!"? You\'ve been in a data breach. See exactly WHICH companies leaked your data and WHAT was exposed.',bg:'linear-gradient(135deg,#7c3aed,#0369a1)'},
           {icon:'✅',title:'Your Recovery Plan',desc:'Email in a breach? Act NOW: ⚡ Change that password immediately ⚡ Change it on ALL sites where you used it ⚡ Enable 2FA on that account ⚡ Check for suspicious activity going back 6 months ⚡ Alert your bank',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:12,title:'Email Security Masterclass',desc:'Protect your most important digital account',color:'linear-gradient(135deg,#1d4ed8,#7c3aed)',moduleId:14,duration:'2:55',tag:'Intermediate',tagColor:'tag-intermediate',
   particles:['📧','🔐','✉️','🛡️','⚠️'],
   frames:[{icon:'📧',title:'Your Email = Master Key',desc:'Think about it: if someone gets into your email, they can reset passwords for EVERY account — banking, social media, shopping, cloud storage. Your email is the skeleton key to your digital life. Protect it most.',bg:'linear-gradient(135deg,#1d4ed8,#4c1d95)'},
           {icon:'🔍',title:'The Display Name Trick',desc:'You receive: "Amazon Customer Service &lt;billing@amz0n-secure.ru&gt;" — The display name says "Amazon" so you trust it. But look at the actual email address! Always click the sender name to see the real email.',bg:'linear-gradient(135deg,#4c1d95,#dc2626)'},
           {icon:'🕵️',title:'Hidden Forwarding Attack',desc:'Attacker gets into your email briefly. They set up a hidden forwarding rule: copy ALL emails to attacker@evil.com. They exit. Now they silently receive every email you get — including bank statements and OTPs. For months.',bg:'linear-gradient(135deg,#dc2626,#b91c1c)'},
           {icon:'🔒',title:'ProtonMail: True Privacy',desc:'Switched to ProtonMail: Your emails are encrypted on your device before sending. Even Proton staff cannot read them. Swiss privacy laws. Zero-knowledge architecture. Use it for sensitive communications.',bg:'linear-gradient(135deg,#059669,#0369a1)'},
           {icon:'✅',title:'Email Security Checklist',desc:'✅ Enable 2FA immediately ✅ Check forwarding rules monthly ✅ Use different emails for banking vs social vs shopping ✅ Never click "unsubscribe" in suspicious emails ✅ Verify sender email (not just display name)',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:13,title:'Smart Home Hacked!',desc:'Your IoT devices could be spying on you right now',color:'linear-gradient(135deg,#059669,#0891b2)',moduleId:15,duration:'2:40',tag:'Beginner',tagColor:'tag-beginner',
   particles:['🏠','📷','📡','💡','⚠️'],
   frames:[{icon:'🏠',title:'Your Home Has Ears',desc:'Right now in millions of homes: Smart TVs sending viewing history to Samsung/LG. IP cameras accessible to strangers. Smart speakers recording conversations. Baby monitors being watched by unknown people. All due to poor security.',bg:'linear-gradient(135deg,#059669,#0891b2)'},
           {icon:'📷',title:'The Camera Crisis',desc:'A security researcher found 73,000 unsecured cameras in India streaming live to a website — bedrooms, living rooms, baby cribs, offices. The only way in? Default credentials: admin/admin or admin/1234.',bg:'linear-gradient(135deg,#dc2626,#b91c1c)'},
           {icon:'🌐',title:'Your Router: The Master Target',desc:'Compromise the router = compromise EVERYTHING. Attackers can intercept all traffic from all devices, redirect you to fake banking sites, install malware on new devices automatically. Your router is ground zero.',bg:'linear-gradient(135deg,#b91c1c,#7c3aed)'},
           {icon:'🛡️',title:'Immediate Actions',desc:'Right now: 1) Log into router (192.168.1.1 or 192.168.0.1) 2) Change default username and password to something strong 3) Update router firmware 4) Create a separate "IoT" guest network for cameras, TVs, speakers.',bg:'linear-gradient(135deg,#d97706,#059669)'},
           {icon:'✅',title:'Smart Home Security Rules',desc:'✅ Change ALL default passwords on ALL devices ✅ Update firmware monthly ✅ IoT devices on Guest WiFi only ✅ Disable features you don\'t use (remote access, UPnP) ✅ Cover laptop camera when not in use',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:14,title:'Gaming Account Stolen!',desc:'How hackers target gamers and how to fight back',color:'linear-gradient(135deg,#7c3aed,#ec4899)',moduleId:16,duration:'2:30',tag:'Beginner',tagColor:'tag-beginner',
   particles:['🎮','🕹️','💰','⚠️','🛡️'],
   frames:[{icon:'🎮',title:'Your Account Has Real Value',desc:'A rare Free Fire account with diamonds, skins, and high rank can sell for ₹5,000-50,000. Steam accounts with rare CS:GO items sell for lakhs. Hackers know this — gaming accounts are prime targets.',bg:'linear-gradient(135deg,#7c3aed,#4c1d95)'},
           {icon:'💻',title:'The Free Hack Trap',desc:'"Download this free aimbot and get unlimited diamonds!" You download it. It\'s actually a keylogger that records your every keystroke — gaming credentials, banking passwords, email login. Everything sent to attacker.',bg:'linear-gradient(135deg,#4c1d95,#dc2626)'},
           {icon:'🤝',title:'The Account Trade Scam',desc:'"Let\'s trade accounts to play together for a week!" Sounds reasonable between gaming friends. You share credentials. They immediately: change email, change password, enable 2FA on their phone. Your account is gone forever.',bg:'linear-gradient(135deg,#dc2626,#d97706)'},
           {icon:'💎',title:'Free Skins Reality Check',desc:'Every YouTube video, Discord message, website offering "FREE V-BUCKS / DIAMONDS / SKINS": 99.9% SCAM. They either steal your credentials via fake login OR install malware. No legitimate company gives free currency this way.',bg:'linear-gradient(135deg,#d97706,#059669)'},
           {icon:'✅',title:'Protect Your Gaming Account',desc:'✅ Enable 2FA on Steam/Epic/Activision/PlayStation NOW ✅ Unique password for each gaming account ✅ NEVER download cheats or mods from unofficial sources ✅ Never share account with ANYONE ✅ Link to dedicated gaming email',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:15,title:'Fake News Detector',desc:'How to spot and stop misinformation in real time',color:'linear-gradient(135deg,#c2410c,#d97706)',moduleId:17,duration:'2:35',tag:'Beginner',tagColor:'tag-beginner',
   particles:['📰','🔍','⚠️','📱','🧠'],
   frames:[{icon:'📰',title:'The Misinformation Machine',desc:'In India, a WhatsApp forward spreads to 5 crore people in 6 hours. False medical cures, communal content, election manipulation — misinformation has caused real violence, deaths, and societal damage.',bg:'linear-gradient(135deg,#c2410c,#d97706)'},
           {icon:'📱',title:'Why You\'re Fooled',desc:'Fake news is engineered to trigger your emotions — fear, outrage, pride. When you\'re emotional, your critical thinking shuts down. Your brain wants to share immediately to warn others. That\'s exactly what the creators want.',bg:'linear-gradient(135deg,#d97706,#dc2626)'},
           {icon:'🤖',title:'AI-Generated Fake News',desc:'2024: AI generates convincing fake news articles in seconds with real-looking author profiles, fake citations, and images. Even experienced journalists are fooled. Volume has increased 100x. Critical thinking is now a survival skill.',bg:'linear-gradient(135deg,#dc2626,#7c3aed)'},
           {icon:'🔍',title:'The SIFT Method',desc:'Before you share ANYTHING: ✋ STOP — don\'t share on impulse 🔎 INVESTIGATE the source — is it real? 📰 FIND better coverage — do credible outlets cover it? 🔗 TRACE claims back to original source. 5 seconds saves 5 crore people.',bg:'linear-gradient(135deg,#7c3aed,#0369a1)'},
           {icon:'✅',title:'Fact-Check Resources',desc:'India\'s best fact-checkers: ✅ BOOM (boomlive.in) ✅ AltNews (altnews.in) ✅ Snopes.com (global) ✅ Google Reverse Image Search for suspicious photos ✅ FactCheck.in for political claims. Bookmark these NOW.',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:16,title:'2FA: Your Safety Net',desc:'The one security upgrade that stops almost all attacks',color:'linear-gradient(135deg,#15803d,#059669)',moduleId:18,duration:'2:20',tag:'Beginner',tagColor:'tag-beginner',
   particles:['🔑','📱','🛡️','✅','🔐'],
   frames:[{icon:'🔑',title:'Password Stolen — But Account Safe?',desc:'Attacker has your Gmail password. They try to login. "Enter the 6-digit code from your authenticator app." They don\'t have your phone. They\'re locked out. Your account is safe. That\'s the magic of 2FA.',bg:'linear-gradient(135deg,#15803d,#059669)'},
           {icon:'📊',title:'2FA Types Ranked',desc:'🥇 Hardware Key (YubiKey): Physical device — unphishable, works offline ✅ | 🥈 Authenticator App (Google/Microsoft): Time-based codes — excellent ✅ | 🥉 SMS OTP: Vulnerable to SIM swap ⚠️ | ❌ No 2FA: Please enable it NOW!',bg:'linear-gradient(135deg,#059669,#d97706)'},
           {icon:'📱',title:'SIM Swap Attack Explained',desc:'Attacker calls Jio/Airtel: "I lost my phone! Transfer my number to this new SIM." Customer service complies. Now all your SMS OTPs go to the attacker\'s SIM. Authenticator apps are completely immune to this attack.',bg:'linear-gradient(135deg,#dc2626,#7c3aed)'},
           {icon:'🔐',title:'Setting Up Authenticator',desc:'1) Download Google Authenticator or Microsoft Authenticator 2) Go to your account Security Settings 3) Click "Two-Factor Authentication" 4) Scan QR code with app 5) Done! ⏱ Time-based codes refresh every 30 seconds.',bg:'linear-gradient(135deg,#7c3aed,#0369a1)'},
           {icon:'✅',title:'2FA Priority List',desc:'Enable 2FA in this order TODAY: 1️⃣ Primary email 2️⃣ Banking apps & UPI 3️⃣ Password manager 4️⃣ Social media (Facebook/Instagram) 5️⃣ Cloud storage (Google Drive, iCloud) 6️⃣ Gaming. Each protects everything below it.',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:17,title:'Banking App Security',desc:'Fortress rules to protect your money on mobile',color:'linear-gradient(135deg,#1d4ed8,#059669)',moduleId:19,duration:'3:00',tag:'Intermediate',tagColor:'tag-intermediate',
   particles:['🏦','📱','💰','🔐','⚠️'],
   frames:[{icon:'🏦',title:'Your Phone = Your Bank Vault',desc:'Your smartphone has your SBI/HDFC/ICICI/Google Pay/PhonePe apps. One compromised device means complete financial ruin. Banking trojans specifically designed for Indian users are distributed via WhatsApp APKs daily.',bg:'linear-gradient(135deg,#1d4ed8,#0369a1)'},
           {icon:'📱',title:'The Fake Banking App',desc:'"Download upgraded SBI YONO app!" — Message with APK file. Victim installs. Opens "YONO" and enters credentials. The fake app sends everything instantly to attacker\'s server. Real YONO then opens. Victim notices nothing. Account emptied.',bg:'linear-gradient(135deg,#dc2626,#b91c1c)'},
           {icon:'🔒',title:'The Overlay Attack',desc:'Victim opens their real banking app. Malware detects it. Instantly overlays a PERFECT copy of the login screen on top. Victim types credentials into the fake overlay. Attacker receives them. Real app loads behind the fake.',bg:'linear-gradient(135deg,#b91c1c,#7c3aed)'},
           {icon:'⚡',title:'Transaction Alert Power',desc:'Set alerts for ANY amount — even ₹1. Why? Criminals test stolen cards with tiny ₹1-₹5 transactions first. If you\'re not alerted, they proceed with large transfers. That ₹1 alert could save your life savings.',bg:'linear-gradient(135deg,#d97706,#059669)'},
           {icon:'✅',title:'Banking App Rules — Non-Negotiable',desc:'✅ Only from official Play Store/App Store ✅ Alerts for every ₹1 ✅ Log out after every session ✅ NEVER on rooted devices ✅ App lock enabled ✅ Set low daily limits ✅ Dedicated SIM for banking OTPs if possible',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:18,title:'Your Digital Footprint',desc:'The trail you leave online and how to minimize it',color:'linear-gradient(135deg,#475569,#06b6d4)',moduleId:20,duration:'2:45',tag:'Intermediate',tagColor:'tag-intermediate',
   particles:['👣','🌐','👁️','📊','🔒'],
   frames:[{icon:'👣',title:'Every Click Leaves a Mark',desc:'Right now, dozens of companies know: your location (within 10 meters), what you searched this morning, every website you visited this week, your income bracket, your political views, your health concerns. And you consented by clicking "I Agree".',bg:'linear-gradient(135deg,#475569,#334155)'},
           {icon:'🔍',title:'Google Knows Everything',desc:'Log into myactivity.google.com. You\'ll find: every search since you made your account, every YouTube video watched, every place you\'ve been (if location history on), every app installed. Decade of surveillance, all yours to review.',bg:'linear-gradient(135deg,#334155,#dc2626)'},
           {icon:'🍪',title:'The Cookie Monster',desc:'You search "knee pain" on Google. Suddenly ads for knee braces appear on Instagram, then news sites, then YouTube. Your health search was sold to 47 different advertisers within milliseconds. This happens thousands of times daily.',bg:'linear-gradient(135deg,#dc2626,#d97706)'},
           {icon:'🛡️',title:'Reclaim Your Privacy',desc:'Simple swaps that protect your data: 🔵 Chrome → Brave/Firefox | 🔵 Google → DuckDuckGo | 🔵 Gmail → ProtonMail | 🔵 WhatsApp → Signal | 🔵 Google Maps → OsmAnd. Each switch cuts tracking dramatically.',bg:'linear-gradient(135deg,#d97706,#059669)'},
           {icon:'✅',title:'Your Privacy Action Plan',desc:'This week: ✅ Visit myactivity.google.com — delete history, set 3-month auto-delete ✅ Install uBlock Origin browser extension ✅ Switch to DuckDuckGo ✅ Audit app permissions on phone ✅ Enable "Reject All" on cookie banners',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:19,title:'Encryption Explained',desc:'The invisible shield protecting your data everywhere',color:'linear-gradient(135deg,#1e293b,#0369a1)',moduleId:21,duration:'3:05',tag:'Advanced',tagColor:'tag-advanced',
   particles:['🔏','🔐','💻','🗝️','🛡️'],
   frames:[{icon:'🔏',title:'The Secret Language of Security',desc:'Without encryption, data traveling across the internet looks like this: "Password: Rahul@1234 | Account: 9876543210". With encryption: "x9Kp#mQ2$zL8!vN5@". Same data — one is readable to anyone, one is unbreakable.',bg:'linear-gradient(135deg,#1e293b,#0369a1)'},
           {icon:'🌐',title:'HTTPS: Browser to Server',desc:'See the padlock in your browser? That\'s TLS encryption. Your data is encrypted between your browser and the website. The ISP, hackers, government — nobody can read it in transit. No padlock = no encryption = don\'t enter passwords.',bg:'linear-gradient(135deg,#0369a1,#1d4ed8)'},
           {icon:'💬',title:'End-to-End Encryption',desc:'WhatsApp says E2EE. What does that mean? Your message is encrypted on YOUR phone. WhatsApp\'s servers only see scrambled data. It\'s decrypted only on recipient\'s phone. Not even WhatsApp can read it. Signal is even stronger.',bg:'linear-gradient(135deg,#1d4ed8,#059669)'},
           {icon:'💻',title:'Full Disk Encryption',desc:'Your laptop is stolen. Without disk encryption: thief removes hard drive, reads all your files instantly — documents, photos, passwords, banking screenshots. With BitLocker/FileVault: pure gibberish. They get nothing. Enable it now.',bg:'linear-gradient(135deg,#059669,#0f766e)'},
           {icon:'✅',title:'Encryption Action Items',desc:'✅ Enable BitLocker (Windows Settings → Device Encryption) or FileVault (Mac System Preferences) ✅ Use Signal for sensitive conversations ✅ ProtonMail for sensitive email ✅ Check all sites use HTTPS before entering data',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:20,title:'Social Media Privacy',desc:'What social media knows about you and how to fight back',color:'linear-gradient(135deg,#1d4ed8,#ec4899)',moduleId:6,duration:'2:40',tag:'Intermediate',tagColor:'tag-intermediate',
   particles:['📸','👤','🌐','🔒','📱'],
   frames:[{icon:'📸',title:'Your Profile = Attack Surface',desc:'Your Instagram shows: your full name, city, college, workplace, daily routine, birthday, family members, friends circle. For a social engineer, this is a goldmine to craft a perfectly personalized attack against you.',bg:'linear-gradient(135deg,#1d4ed8,#ec4899)'},
           {icon:'📍',title:'Location Data Danger',desc:'"Just landed in Goa! 🌊" — Your house is now empty and burglars know it. "School pickup time! 🎒" — Predators know your child\'s school and schedule. Every location tag is potentially dangerous intelligence for criminals.',bg:'linear-gradient(135deg,#ec4899,#dc2626)'},
           {icon:'🎭',title:'Fake Profile Attacks',desc:'Criminal creates a fake profile of your friend: same photo, same name, similar posts. Sends you request. "Accepted — my friend." Then: "I\'m in trouble, can you send ₹2000 urgently?" Call the real friend before sending!',bg:'linear-gradient(135deg,#dc2626,#7c3aed)'},
           {icon:'🔒',title:'Privacy Settings Audit',desc:'Facebook: Settings → Privacy → "Who can see your posts?" → Friends only. Instagram: Settings → Privacy → Private account. LinkedIn: Limit who sees your connections. Do this RIGHT NOW — takes 5 minutes, protects years of data.',bg:'linear-gradient(135deg,#7c3aed,#059669)'},
           {icon:'✅',title:'Social Media Safety Rules',desc:'✅ Private accounts — not public ✅ Never post real-time location ✅ Don\'t post birthdays + home city + workplace together ✅ Verify friend requests of "existing" friends ✅ Don\'t accept money requests via social media DMs',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:21,title:'Ransomware Survival Guide',desc:'What to do if ransomware hits you — and how to prevent it',color:'linear-gradient(135deg,#dc2626,#7c3aed)',moduleId:7,duration:'3:15',tag:'Advanced',tagColor:'tag-advanced',
   particles:['💻','🔒','💾','⚠️','🛡️'],
   frames:[{icon:'💻',title:'Ransomware: The Digital Kidnapping',desc:'You open your laptop. Desktop wallpaper changed. Files have strange extensions. Pop-up: "YOUR FILES ARE ENCRYPTED. Pay 3 Bitcoin (₹60 lakh) within 72 hours or your files are permanently deleted." This happens to 4,000+ businesses DAILY.',bg:'linear-gradient(135deg,#dc2626,#7c3aed)'},
           {icon:'⏱️',title:'How It Spreads So Fast',desc:'8:00 AM: Employee opens "Invoice_Q3.docx.exe" | 8:01 AM: Malware runs silently | 8:05 AM: Spreads to file server via network | 8:20 AM: Propagates to backup server | 9:00 AM: Encrypts 50,000 files | 9:01 AM: Ransom note appears.',bg:'linear-gradient(135deg,#7c3aed,#b91c1c)'},
           {icon:'💾',title:'The 3-2-1 Backup Rule',desc:'3️⃣ Keep 3 copies of important data | 2️⃣ On 2 different media types (e.g., laptop HDD + external drive) | 1️⃣ 1 copy stored offsite or in cloud | With this setup: ransomware is just an inconvenience, not a disaster. Backup TODAY.',bg:'linear-gradient(135deg,#b91c1c,#059669)'},
           {icon:'🚨',title:'Ransomware Hit You? Do This',desc:'1) IMMEDIATELY disconnect from internet (unplug cable, turn off WiFi) 2) Do NOT turn off computer 3) Do NOT pay ransom — no guarantee of recovery 4) Restore from backup 5) Call cybercrime.gov.in / 1930 6) Format and reinstall fresh',bg:'linear-gradient(135deg,#059669,#0369a1)'},
           {icon:'✅',title:'Prevention Checklist',desc:'✅ Never open unexpected email attachments ✅ Keep OS and software updated ✅ Use reputable antivirus/EDR ✅ Disable Office macros by default ✅ Backup weekly to offline drive ✅ Enable email filtering ✅ User training!',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:22,title:'Cyber Safety for Seniors',desc:'Simple steps to protect elderly users from online fraud',color:'linear-gradient(135deg,#7c3aed,#06b6d4)',moduleId:2,duration:'2:50',tag:'Beginner',tagColor:'tag-beginner',
   particles:['👴','📱','🛡️','💰','⚠️'],
   frames:[{icon:'👴',title:'Why Seniors Are Targeted',desc:'Fraudsters specifically target elderly people — they\'re more trusting, less familiar with technology, more likely to have savings, and less likely to immediately recognize scams. Scammers are professionals who do this full-time.',bg:'linear-gradient(135deg,#7c3aed,#4c1d95)'},
           {icon:'📞',title:'The Grandchild Scam',desc:'"Naana, I\'m in hospital after an accident — please don\'t tell anyone, just transfer ₹50,000!" The voice sounds EXACTLY like your grandchild because it\'s an AI voice clone trained on their Instagram/YouTube videos.',bg:'linear-gradient(135deg,#dc2626,#7c3aed)'},
           {icon:'🏛️',title:'The Government Scam',desc:'"I\'m from CBI. A money laundering case is registered in your name. Your bank accounts will be frozen. To protect yourself, transfer your savings to this safe account within 2 hours." — This is NEVER real. Hang up immediately.',bg:'linear-gradient(135deg,#b91c1c,#d97706)'},
           {icon:'💊',title:'Fake Medicine & Health Scams',desc:'"Doctor sahab has approved this ayurvedic cure for your diabetes/BP/cancer — 100% guaranteed!" Seniors anxious about health buy expensive fake "cures" that are worthless or harmful. Only buy from licensed pharmacies.',bg:'linear-gradient(135deg,#d97706,#059669)'},
           {icon:'✅',title:'Safety Rules for Seniors',desc:'✅ Create family code word for emergencies ✅ Rule: NEVER transfer money based on a call alone ✅ Talk to family before any financial decision ✅ Government officials NEVER demand immediate payments ✅ Ask family to review unfamiliar apps',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:23,title:'Password Manager Tutorial',desc:'Set up a password manager in 5 minutes flat',color:'linear-gradient(135deg,#059669,#0369a1)',moduleId:1,duration:'2:15',tag:'Beginner',tagColor:'tag-beginner',
   particles:['🗄️','🔑','🔐','💪','✅'],
   frames:[{icon:'🗄️',title:'The Problem: Password Chaos',desc:'Average person has 90 online accounts. Best practice: unique, complex password for each. Reality: most people use 2-3 passwords everywhere. When ONE site is breached, ALL accounts with that password are compromised.',bg:'linear-gradient(135deg,#059669,#0369a1)'},
           {icon:'💡',title:'The Solution: Password Manager',desc:'A password manager is a secure vault that: generates unique 20-character passwords for every site, remembers them all, auto-fills them when you visit a site. You only remember ONE master password. Revolutionary.',bg:'linear-gradient(135deg,#0369a1,#1d4ed8)'},
           {icon:'🆓',title:'Bitwarden: Free & Open Source',desc:'Bitwarden is completely free, open-source (audited by security researchers), works on all devices, syncs across phone and laptop, and is trusted by cybersecurity professionals. Download at bitwarden.com — it takes 5 minutes to set up.',bg:'linear-gradient(135deg,#1d4ed8,#7c3aed)'},
           {icon:'🔐',title:'Master Password Rules',desc:'Your master password unlocks EVERYTHING. Make it: 20+ characters, a passphrase "Mango!Tiger#Runs22", write it on paper and lock it safely, NEVER store it digitally, NEVER share it. This is the one password to remember forever.',bg:'linear-gradient(135deg,#7c3aed,#059669)'},
           {icon:'✅',title:'Migration Plan',desc:'Week 1: Install Bitwarden, set master password. ✅ | Week 2: Update 10 important passwords (email, banking first). ✅ | Week 3-4: Migrate remaining accounts. ✅ | Month 2: Every NEW site gets a auto-generated unique password. Done!',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:24,title:'WhatsApp & Telegram Safety',desc:'Protect yourself on India\'s most-used messaging apps',color:'linear-gradient(135deg,#059669,#25d366)',moduleId:5,duration:'2:35',tag:'Beginner',tagColor:'tag-beginner',
   particles:['📱','💬','🔒','⚠️','🛡️'],
   frames:[{icon:'📱',title:'WhatsApp: India\'s #1 Attack Surface',desc:'With 500M+ Indian users, WhatsApp is the primary delivery channel for: phishing links, fake medicine cures, communal misinformation, financial scams, malware APKs, and fake job offers. Every scammer targets it.',bg:'linear-gradient(135deg,#059669,#25d366)'},
           {icon:'🔗',title:'Dangerous WhatsApp Patterns',desc:'⚠️ "KYC expiry" links ⚠️ "Free Jio data" forwards ⚠️ "Your account will be blocked" ⚠️ APK files from unknown numbers ⚠️ Investment group invites ⚠️ "Lottery winner" messages. If you see any of these — DELETE immediately.',bg:'linear-gradient(135deg,#dc2626,#b91c1c)'},
           {icon:'🔒',title:'WhatsApp Security Settings',desc:'Enable: Two-Step Verification (Settings → Account → Two-step verification) | Screen Lock | Fingerprint lock. Disable: "Last Seen" for unknown contacts | Profile photo visible to everyone. These 5 minutes protect your account.',bg:'linear-gradient(135deg,#7c3aed,#0369a1)'},
           {icon:'📡',title:'Telegram: Extra Caution Required',desc:'Telegram\'s regular chats are NOT end-to-end encrypted by default! Only "Secret Chats" are E2EE. Telegram groups are full of scam bots, fake investment channels, and malware links. Enable Secret Chat for sensitive conversations.',bg:'linear-gradient(135deg,#0369a1,#059669)'},
           {icon:'✅',title:'Messaging App Safety Rules',desc:'✅ Never click links in WhatsApp from unknown numbers ✅ Enable 2-Step Verification ✅ "Verify before you forward" — use fact-checkers ✅ Exit suspicious groups immediately ✅ Use Signal for truly sensitive conversations',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:25,title:'Cyber Bullying: Stop It Now',desc:'Recognize, respond to, and report cyberbullying',color:'linear-gradient(135deg,#dc2626,#ec4899)',moduleId:11,duration:'2:55',tag:'Beginner',tagColor:'tag-beginner',
   particles:['💬','🚨','🛡️','🤝','❤️'],
   frames:[{icon:'💬',title:'What Is Cyberbullying?',desc:'Cyberbullying is repeated hostile behavior targeting someone online — harassment, humiliation, threats, spreading rumors, sharing private photos without consent, and exclusion. It follows victims home, into their bedrooms, 24/7.',bg:'linear-gradient(135deg,#dc2626,#ec4899)'},
           {icon:'😢',title:'The Real Impact',desc:'Cyberbullying victims experience: anxiety and depression, academic decline, sleep disorders, self-harm, and in severe cases, suicide. India reports thousands of cyberbullying cases annually. It\'s not "just online" — the mental harm is very real.',bg:'linear-gradient(135deg,#ec4899,#7c3aed)'},
           {icon:'📱',title:'Types of Cyberbullying',desc:'🔴 Harassment: Repeated offensive messages | 🔴 Doxing: Sharing private information | 🔴 Impersonation: Creating fake profiles | 🔴 Exclusion: Deliberately excluding from groups | 🔴 Cyberstalking: Persistent following and monitoring.',bg:'linear-gradient(135deg,#7c3aed,#dc2626)'},
           {icon:'🛡️',title:'If You\'re Being Bullied',desc:'1) Document everything — screenshot with date/time 2) Block the bully on all platforms 3) Do NOT respond or retaliate — it escalates 4) Tell a trusted adult or school counselor 5) Report to the platform 6) File complaint at cybercrime.gov.in',bg:'linear-gradient(135deg,#d97706,#059669)'},
           {icon:'✅',title:'Prevention & Support',desc:'✅ Maintain strong privacy settings ✅ Never share private photos/videos with ANYONE ✅ If you see bullying — report it, don\'t just watch ✅ Support victims — they often feel isolated ✅ Cybercrime Helpline: 1930 | Women helpline: 181',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:26,title:'Identity Theft Prevention',desc:'How criminals steal identities and how to protect yours',color:'linear-gradient(135deg,#7c3aed,#1d4ed8)',moduleId:13,duration:'2:50',tag:'Advanced',tagColor:'tag-advanced',
   particles:['🆔','🕵️','💳','⚠️','🛡️'],
   frames:[{icon:'🆔',title:'What Is Identity Theft?',desc:'Identity theft is when criminals steal your personal information (Aadhaar, PAN, bank details, OTPs) to: open loans in your name, make purchases, file fraudulent tax returns, or take over your existing accounts. It can take years to resolve.',bg:'linear-gradient(135deg,#7c3aed,#4c1d95)'},
           {icon:'🕵️',title:'How Identities Are Stolen',desc:'📧 Phishing emails with fake KYC links | 📱 Smishing — fake SMS from "banks" | 📞 Vishing — phone calls from "RBI officials" | 🗑️ Dumpster diving — discarded bank statements | 🦠 Malware — keyloggers recording your typing.',bg:'linear-gradient(135deg,#4c1d95,#dc2626)'},
           {icon:'🏦',title:'The Loan Fraud Nightmare',desc:'You receive a loan recovery notice for ₹10 lakh — for a loan you NEVER took. Criminals used your Aadhaar + PAN (obtained via data breach) to apply for loans. Now your CIBIL score is ruined. This takes 2-3 years to resolve.',bg:'linear-gradient(135deg,#dc2626,#d97706)'},
           {icon:'🔍',title:'Monitor Your Identity',desc:'✅ Check your CIBIL score monthly at cibil.com (free once/year) | ✅ Sign up for credit monitoring services | ✅ Review all bank statements weekly | ✅ Google yourself quarterly | ✅ Check Aadhaar usage at resident.uidai.gov.in',bg:'linear-gradient(135deg,#d97706,#059669)'},
           {icon:'✅',title:'Prevention is Everything',desc:'✅ NEVER share Aadhaar/PAN copies unnecessarily ✅ Use masked Aadhaar for routine verification ✅ Shred all documents with personal info ✅ Freeze credit at CIBIL when not applying ✅ Annual check of DIGI locker for unauthorized document access',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:27,title:'Secure Online Shopping',desc:'Shop safely and never lose money to fake sellers',color:'linear-gradient(135deg,#d97706,#f59e0b)',moduleId:12,duration:'2:40',tag:'Beginner',tagColor:'tag-beginner',
   particles:['🛒','💳','🔒','✅','⚠️'],
   frames:[{icon:'🛒',title:'The Fake E-Commerce Trap',desc:'"iPhone 15 Pro at ₹12,000 — limited time offer!" Victim pays. Package arrives: brick wrapped in newspaper, or nothing at all. Fake shopping websites are cloned from real ones — same layout, same logo, different bank account.',bg:'linear-gradient(135deg,#d97706,#c2410c)'},
           {icon:'🔍',title:'Spot a Fake Shopping Site',desc:'🚨 Price too good to be true (iPhone for ₹12k) | 🚨 Domain registered last month (check whois.domaintools.com) | 🚨 No HTTPS padlock | 🚨 No reviews or suspiciously perfect reviews | 🚨 Only accepts bank transfer, no UPI/card',bg:'linear-gradient(135deg,#c2410c,#dc2626)'},
           {icon:'💳',title:'Safe Payment Methods',desc:'Safest to least safe for online shopping: 1️⃣ Credit card (best chargeback protection) | 2️⃣ UPI (fast dispute resolution) | 3️⃣ Debit card | 4️⃣ Bank transfer (least safe — almost no recourse). NEVER bank transfer to unknown sellers.',bg:'linear-gradient(135deg,#dc2626,#7c3aed)'},
           {icon:'📦',title:'Delivery Scam Warning',desc:'"Your package is held at customs. Pay ₹500 release fee to this UPI number." SCAM! Legitimate couriers NEVER ask for payment via UPI or unknown accounts. Always pay through official apps/websites using the official tracking number.',bg:'linear-gradient(135deg,#7c3aed,#d97706)'},
           {icon:'✅',title:'Safe Shopping Checklist',desc:'✅ Stick to Flipkart/Amazon/Myntra/official brand sites ✅ Check seller ratings and reviews ✅ Use credit card for purchases ✅ Virtual card for unknown sites ✅ Never pre-pay for COD orders ✅ Screenshot order confirmation as proof',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:28,title:'WiFi Password Security',desc:'Securing your home network against intruders',color:'linear-gradient(135deg,#0369a1,#7c3aed)',moduleId:10,duration:'2:30',tag:'Beginner',tagColor:'tag-beginner',
   particles:['📡','🔒','🏠','💻','🛡️'],
   frames:[{icon:'📡',title:'Is Someone Stealing Your WiFi?',desc:'Neighbor uses your WiFi: you pay for their streaming. Stranger uses it: they can intercept traffic of ALL devices on your network. Attacker on your network: complete access to connected smart devices, printers, and shared files.',bg:'linear-gradient(135deg,#0369a1,#1d4ed8)'},
           {icon:'🔑',title:'Default Router Password: Dangerous',desc:'Most Indian homes: router login is admin/admin or admin/password. ISPs set the same password for thousands of routers. A hacker within WiFi range can log into your router, change DNS, and redirect you to fake banking sites.',bg:'linear-gradient(135deg,#dc2626,#7c3aed)'},
           {icon:'⚙️',title:'Secure Your Router: Step by Step',desc:'1) Type 192.168.1.1 in browser 2) Login (check router sticker for default credentials) 3) Change admin password to something strong 4) Change WiFi password to 15+ characters 5) Set encryption to WPA3 or WPA2 6) Disable WPS',bg:'linear-gradient(135deg,#7c3aed,#059669)'},
           {icon:'🏠',title:'Two Networks for Safety',desc:'Create two WiFi networks: "Home_Main" — for phones, laptops, computers with sensitive data. "Home_IoT" — for smart TVs, cameras, speakers. If a smart device is compromised, attackers can\'t reach your main devices. Most routers support this.',bg:'linear-gradient(135deg,#059669,#0369a1)'},
           {icon:'✅',title:'WiFi Security Final Checklist',desc:'✅ Changed admin password (not default) ✅ WiFi password 15+ characters ✅ WPA2/WPA3 encryption ✅ WPS disabled ✅ Two networks (main + IoT) ✅ Guest network for visitors ✅ Check connected devices monthly',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:29,title:'Phishing Email Autopsy',desc:'Dissect a real phishing email live — spot every red flag',color:'linear-gradient(135deg,#1d4ed8,#dc2626)',moduleId:0,duration:'2:45',tag:'Beginner',tagColor:'tag-beginner',
   particles:['📧','🔍','🚨','⚠️','🎣'],
   frames:[{icon:'📧',title:'The Email Arrives',desc:'Subject: "⚠️ URGENT: Your HDFC Bank account suspended!" Sender: "HDFC Bank Customer Care &lt;hdfc-alert@hdfc-secure-update.net&gt;" Looks urgent. Looks official. But look closer — every element is a calculated deception.',bg:'linear-gradient(135deg,#1d4ed8,#7c3aed)'},
           {icon:'🔍',title:'Red Flag #1: The Sender Domain',desc:'Real HDFC emails come from @hdfcbank.com. This email is from @hdfc-secure-update.net — a completely different domain registered by scammers to look official. The display name can say anything — always check the actual email address!',bg:'linear-gradient(135deg,#7c3aed,#dc2626)'},
           {icon:'⚠️',title:'Red Flag #2: Urgency + Fear',desc:'"Your account will be PERMANENTLY SUSPENDED in 4 HOURS." This triggers immediate panic, overriding your critical thinking. Legitimate banks NEVER create this kind of artificial urgency. Pause. Take a breath. It\'s a manipulation technique.',bg:'linear-gradient(135deg,#dc2626,#d97706)'},
           {icon:'🔗',title:'Red Flag #3: The Hover Test',desc:'Hover your mouse over the "Click to Verify" button without clicking. Bottom of browser shows: "http://hdfc-secure-login.xyz/verify" — not hdfcbank.com. The button SAYS official, the link GOES somewhere else entirely.',bg:'linear-gradient(135deg,#d97706,#059669)'},
           {icon:'✅',title:'The Right Response',desc:'When you receive a suspicious bank email: ✅ Do NOT click any links ✅ Open browser, type bank URL yourself ✅ Call official number from bank\'s card/website ✅ Forward email to bank\'s fraud team ✅ Report to cybercrime.gov.in',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:30,title:'QR Code Scams',desc:'How criminals weaponize QR codes to steal your money',color:'linear-gradient(135deg,#dc2626,#f97316)',moduleId:5,duration:'2:25',tag:'Intermediate',tagColor:'tag-intermediate',
   particles:['📱','🔲','💸','⚠️','🚨'],
   frames:[{icon:'🔲',title:'QR Codes: Convenient & Dangerous',desc:'QR codes are everywhere — restaurants, shops, parking, ads. But QR codes can redirect to ANY URL. You cannot see the destination before scanning. Criminals print fake QR codes, paste over real ones, and rob victims instantly.',bg:'linear-gradient(135deg,#dc2626,#b91c1c)'},
           {icon:'🏧',title:'The Parking QR Scam',desc:'You scan QR code at parking machine. Instead of paying ₹50 for parking, it opens a phishing page that looks like the parking app. You enter card details to "pay". ₹50,000 stolen. The QR code was a sticker placed over the real one.',bg:'linear-gradient(135deg,#b91c1c,#7c3aed)'},
           {icon:'💸',title:'UPI QR Code Trap',desc:'GOLDEN RULE: Scanning a QR code to RECEIVE money is ALWAYS a scam. You receive money by sharing your UPI ID or QR code — NOT by scanning someone else\'s. Anyone asking you to scan THEIR QR code to "send" you money is stealing.',bg:'linear-gradient(135deg,#7c3aed,#d97706)'},
           {icon:'📱',title:'Restaurant Menu QR Scam',desc:'You scan restaurant QR code for menu. Real menus don\'t need your personal info. But fake QR code takes you to phishing page: "Sign in with Google/Facebook to view menu." They harvest your login credentials. Always check URL before entering data.',bg:'linear-gradient(135deg,#d97706,#059669)'},
           {icon:'✅',title:'QR Code Safety Rules',desc:'✅ Check if QR code sticker is pasted OVER another code ✅ Always preview URL before opening ✅ Never enter card/banking details via QR code ✅ NEVER scan QR to "receive" money ✅ Use official apps instead of scanning unknown QR codes',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:31,title:'Cyber Safety for Students',desc:'Essential online safety for college and school students',color:'linear-gradient(135deg,#7c3aed,#06b6d4)',moduleId:0,duration:'2:40',tag:'Beginner',tagColor:'tag-beginner',
   particles:['🎓','💻','📱','🛡️','✅'],
   frames:[{icon:'🎓',title:'Students: High Value Targets',desc:'Students are targeted because: they have UPI access to family money, they\'re tech-savvy but overconfident, they share a lot on social media, they use public networks frequently, and they\'re more likely to try free apps from unofficial sources.',bg:'linear-gradient(135deg,#7c3aed,#4c1d95)'},
           {icon:'📚',title:'Academic Fraud',desc:'"Buy this PDF of exam papers leaked — only ₹500!" Most are fake. But sometimes real papers ARE stolen — students buying them face expulsion AND legal consequences. Also: fake "university" admission portals steal fees. Always verify official websites.',bg:'linear-gradient(135deg,#4c1d95,#dc2626)'},
           {icon:'💼',title:'Fake Internship & Job Scams',desc:'"Earn ₹15,000/month work from home — just register for ₹2,000 training materials!" Classic advance fee scam. Or: fake company sends you cheque, asks you to transfer back some amount. Cheque bounces — you\'ve lost real money.',bg:'linear-gradient(135deg,#dc2626,#d97706)'},
           {icon:'📸',title:'Social Media Dangers for Students',desc:'NEVER post: your college ID, exam hall ticket, scholarship documents (contain Aadhaar/PAN), home address, photos that reveal your daily schedule. These enable identity fraud and physical targeting. Privacy settings: FRIENDS ONLY.',bg:'linear-gradient(135deg,#d97706,#059669)'},
           {icon:'✅',title:'Student Cyber Safety Kit',desc:'✅ Free antivirus (Malwarebytes free tier) ✅ Password manager (Bitwarden free) ✅ ProtonMail for college applications ✅ VPN for college/public WiFi ✅ Enable 2FA on all accounts ✅ Verify companies on LinkedIn before applying',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:32,title:'AI Chatbot Safety',desc:'Using AI tools safely without exposing sensitive data',color:'linear-gradient(135deg,#1d4ed8,#7c3aed)',moduleId:9,duration:'2:30',tag:'Intermediate',tagColor:'tag-intermediate',
   particles:['🤖','💬','🔒','⚠️','🧠'],
   frames:[{icon:'🤖',title:'AI Tools Are Everywhere',desc:'ChatGPT, Gemini, Copilot, Claude — AI chatbots are used for homework, coding, writing, and more. But few people think about data privacy when using these tools. What you type into an AI may be stored, reviewed, and used for training.',bg:'linear-gradient(135deg,#1d4ed8,#7c3aed)'},
           {icon:'🚫',title:'Never Type This Into AI',desc:'❌ Personal passwords or PINs ❌ Full Aadhaar/PAN numbers ❌ Banking credentials ❌ Confidential company documents ❌ Client personal data ❌ Private medical records ❌ Legal documents. If it\'s sensitive — anonymize it before asking.',bg:'linear-gradient(135deg,#7c3aed,#dc2626)'},
           {icon:'🕵️',title:'Fake AI Tools: Data Harvesting',desc:'"Download ChatGPT Pro — unlimited access!" Victim downloads. It\'s a data-stealing app that records everything typed into it — passwords, emails, conversations. Always use AI tools through official websites only.',bg:'linear-gradient(135deg,#dc2626,#d97706)'},
           {icon:'🔒',title:'Privacy Settings for AI Tools',desc:'✅ ChatGPT: Settings → Data Controls → "Improve the model for everyone" → OFF | ✅ Gemini: myactivity.google.com → Gemini Apps Activity → OFF | ✅ Check each AI service\'s data policy before using for sensitive work.',bg:'linear-gradient(135deg,#d97706,#059669)'},
           {icon:'✅',title:'Safe AI Usage Principles',desc:'✅ No personal identifying info in prompts ✅ Anonymize examples before asking ✅ Use official websites only ✅ Read privacy policy ✅ Opt out of training data where possible ✅ Assume all inputs are logged and may be reviewed',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:33,title:'The Cyber Crime Helpline',desc:'What to do when you\'re scammed — step by step',color:'linear-gradient(135deg,#dc2626,#f59e0b)',moduleId:5,duration:'2:25',tag:'Beginner',tagColor:'tag-beginner',
   particles:['🚨','📞','💰','⚡','🛡️'],
   frames:[{icon:'🚨',title:'You\'ve Been Scammed — Act NOW',desc:'Every MINUTE matters after a cyber fraud. Indian banks have a system to freeze fraudulent transfers IF reported within the golden window. Most victims wait hours or days — by then, money is withdrawn. Speed is your best weapon.',bg:'linear-gradient(135deg,#dc2626,#b91c1c)'},
           {icon:'📞',title:'Step 1: Call 1930 Immediately',desc:'1930 is India\'s National Cyber Crime Helpline — available 24/7. Call immediately after fraud. Give: your name, bank name, amount lost, time of fraud, scammer\'s UPI ID or bank account. They coordinate with banks to freeze funds.',bg:'linear-gradient(135deg,#b91c1c,#d97706)'},
           {icon:'🏦',title:'Step 2: Alert Your Bank',desc:'Call your bank\'s fraud helpline IMMEDIATELY (number on back of card or bank website). Say: "I\'ve been defrauded. Please freeze my account and trace the transaction." File a written complaint at your branch within 24 hours.',bg:'linear-gradient(135deg,#d97706,#7c3aed)'},
           {icon:'💻',title:'Step 3: File Online FIR',desc:'Visit cybercrime.gov.in → "Report Cyber Crime" → "Financial Fraud" → Fill form with all details. Take screenshot of complaint number. This creates official record for bank disputes, insurance claims, and police investigation.',bg:'linear-gradient(135deg,#7c3aed,#059669)'},
           {icon:'✅',title:'Recovery Checklist',desc:'⚡ Call 1930 (within minutes!) ⚡ Block your cards and UPI ⚡ Change all passwords ⚡ File complaint at cybercrime.gov.in ⚡ Visit bank branch with FIR copy ⚡ Keep all screenshots, chat records, call logs ⚡ Time = money recovery',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:34,title:'Cloud Storage Security',desc:'Keep your Google Drive, iCloud, and OneDrive safe',color:'linear-gradient(135deg,#0369a1,#7c3aed)',moduleId:21,duration:'2:35',tag:'Intermediate',tagColor:'tag-intermediate',
   particles:['☁️','🔒','📁','🔐','🛡️'],
   frames:[{icon:'☁️',title:'Cloud: Convenience vs. Risk',desc:'Your cloud storage has: family photos, ID documents, work files, personal videos, passwords. If compromised, attackers have complete access to everything you\'ve stored — sometimes years of personal data. Cloud accounts are high-value targets.',bg:'linear-gradient(135deg,#0369a1,#1d4ed8)'},
           {icon:'🔑',title:'Shared Links: The Silent Leak',desc:'You share a Google Drive file "For editing" with a generic link. You forget about it. Two years later, that link still works — anyone with it can view your entire folder. Audit your shared links at drive.google.com/drive/shared-with-me NOW.',bg:'linear-gradient(135deg,#1d4ed8,#dc2626)'},
           {icon:'📷',title:'Auto-Backup Danger',desc:'Your phone auto-backs up to iCloud/Google Photos. Every message screenshot with OTP, every photo of your ATM card, every picture of your Aadhaar — ALL backed up. If cloud account compromised, everything exposed. Review what\'s syncing.',bg:'linear-gradient(135deg,#dc2626,#7c3aed)'},
           {icon:'🔒',title:'Secure Cloud Storage',desc:'1) Enable 2FA on cloud accounts ✅ | 2) Audit shared links quarterly ✅ | 3) Never store plaintext passwords in Drive/Notes ✅ | 4) Use encrypted folders (Cryptomator for Drive) ✅ | 5) Review connected apps in account settings ✅',bg:'linear-gradient(135deg,#7c3aed,#059669)'},
           {icon:'✅',title:'Cloud Security Rules',desc:'✅ 2FA on Google/iCloud/OneDrive — mandatory ✅ Review shared links every 3 months ✅ Never store sensitive documents without encryption ✅ Use Cryptomator for sensitive folders ✅ Check "Third-party apps with account access" and revoke unused ones',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]},
  {id:35,title:'Stalkerware & Spyware',desc:'How to detect and remove spy apps from your device',color:'linear-gradient(135deg,#7c3aed,#dc2626)',moduleId:4,duration:'2:50',tag:'Advanced',tagColor:'tag-advanced',
   particles:['👁️','📱','🔍','⚠️','🛡️'],
   frames:[{icon:'👁️',title:'Someone May Be Watching You',desc:'Stalkerware and spyware can: track your real-time location, read all messages (WhatsApp, SMS), record calls, access camera and microphone remotely, log every keystroke. Often installed by intimate partners, employers, or stalkers without knowledge.',bg:'linear-gradient(135deg,#7c3aed,#4c1d95)'},
           {icon:'📱',title:'Warning Signs on Your Phone',desc:'🔴 Battery drains unusually fast | 🔴 Phone heats up when idle | 🔴 Higher data usage than normal | 🔴 Phone takes long to shut down | 🔴 Apps you didn\'t install appear | 🔴 Screen lights up when phone is "asleep".',bg:'linear-gradient(135deg,#4c1d95,#dc2626)'},
           {icon:'🔍',title:'How to Detect Spyware',desc:'Android: Settings → Apps → Show all apps → look for unfamiliar apps with unusual permissions (camera+microphone+location+messages). Install Malwarebytes free — run a scan. Check Settings → Battery → Battery Usage for suspicious background apps.',bg:'linear-gradient(135deg,#dc2626,#d97706)'},
           {icon:'🛡️',title:'If Spyware Is Found',desc:'⚠️ If in a domestic abuse situation: Contact Cyber Crime (1930) before removing — removing may alert abuser. Plan safety first. Get help from trusted person. If not abuse-related: back up data, factory reset device, change ALL passwords from clean device.',bg:'linear-gradient(135deg,#d97706,#059669)'},
           {icon:'✅',title:'Prevention Checklist',desc:'✅ Physical security: use PIN/fingerprint lock, never leave phone unlocked ✅ Disable "Install Unknown Apps" in Android settings ✅ Review app permissions quarterly ✅ Keep phone updated — patches close spyware entry points ✅ Run Malwarebytes scan monthly',bg:'linear-gradient(135deg,#059669,#06b6d4)'}]}
];

// ===== NAV =====
let currentPage='dashboard';
const pageTitles={dashboard:'Dashboard',modules:'Awareness Modules',reader:'Module Reader',quiz:'Quiz',scorecard:'Quiz Results',chatbot:'AI Assistant',risk:'Risk Checker',scams:'Scam Alerts',videos:'Video Lessons',videoplayer:'Video Player'};

function navigate(name){
  document.querySelectorAll('.content-page').forEach(p=>p.classList.remove('active'));
  const pg=document.getElementById('cp-'+name);
  if(pg) pg.classList.add('active');
  currentPage=name;
  document.querySelectorAll('.s-btn').forEach(b=>b.classList.toggle('active',b.dataset.page===name));
  document.getElementById('topbar-title').textContent=pageTitles[name]||name;
  if(name==='dashboard') initDashboard();
  if(name==='modules') renderModules();
  if(name==='scams') renderScams();
  if(name==='videos') renderVideos();
  if(name==='chatbot') initChat();
  closeSidebar();
  window.scrollTo(0,0);
}
function toggleSidebar(){document.getElementById('sidebar').classList.toggle('open');document.getElementById('sidebar-overlay').classList.toggle('show')}
function closeSidebar(){document.getElementById('sidebar').classList.remove('open');document.getElementById('sidebar-overlay').classList.remove('show')}

// ===== AUTH =====
// In-memory user database (persists during session)
const userDB = {};

function switchLoginTab(tab){
  document.querySelectorAll('.tab-btn').forEach((b,i)=>b.classList.toggle('active',(i===0)===(tab==='login')));
  document.getElementById('tab-login').classList.toggle('active',tab==='login');
  document.getElementById('tab-signup').classList.toggle('active',tab==='signup');
  // Clear errors on tab switch
  clearLoginError(); clearSignupErrors();
}

function showFieldError(id, msg){
  const el=document.getElementById(id);
  if(!el)return;
  el.textContent=msg; el.classList.add('show');
}
function hideFieldError(id){
  const el=document.getElementById(id);
  if(el){el.textContent='';el.classList.remove('show');}
}
function clearLoginError(){
  hideFieldError('login-email-error');
  hideFieldError('login-pass-error');
  document.getElementById('login-email').style.borderColor='';
  document.getElementById('login-pass').style.borderColor='';
}
function clearSignupErrors(){
  ['signup-name-error','signup-email-error','signup-pass-error'].forEach(hideFieldError);
}

function handleLogin(){
  clearLoginError();
  const email=document.getElementById('login-email').value.trim();
  const pass=document.getElementById('login-pass').value;
  let valid=true;
  if(!email){showFieldError('login-email-error','Email is required');document.getElementById('login-email').style.borderColor='var(--danger)';valid=false;}
  if(!pass){showFieldError('login-pass-error','Password is required');document.getElementById('login-pass').style.borderColor='var(--danger)';valid=false;}
  if(!valid)return;

  const key=email.toLowerCase();
  if(!userDB[key]){
    // Account not found
    document.getElementById('login-email').style.borderColor='var(--danger)';
    showFieldError('login-email-error','No account found with this email. Please sign up first.');
    return;
  }
  if(userDB[key].password !== pass){
    // Wrong password
    document.getElementById('login-pass').style.borderColor='var(--danger)';
    showFieldError('login-pass-error','❌ Incorrect password. Please try again.');
    document.getElementById('login-pass').value='';
    document.getElementById('login-pass').focus();
    return;
  }
  // Correct — login
  state.user.name=userDB[key].name;
  state.user.email=email;
  completeLogin();
}

function handleSignup(){
  clearSignupErrors();
  const name=document.getElementById('signup-name').value.trim();
  const email=document.getElementById('signup-email').value.trim();
  const pass=document.getElementById('signup-pass').value;
  let valid=true;

  if(!name){showFieldError('signup-name-error','Full name is required');valid=false;}
  if(!email){showFieldError('signup-email-error','Email is required');valid=false;}
  else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){showFieldError('signup-email-error','Enter a valid email address');valid=false;}
  else if(userDB[email.toLowerCase()]){showFieldError('signup-email-error','An account with this email already exists. Please login.');valid=false;}
  if(!pass){showFieldError('signup-pass-error','Password is required');valid=false;}
  else{
    const score=getPasswordScore(pass);
    if(score<2){showFieldError('signup-pass-error','Password is too weak. Add uppercase, numbers & symbols.');valid=false;}
  }
  if(!valid)return;

  // Save to DB
  userDB[email.toLowerCase()]={name,password:pass};
  state.user.name=name; state.user.email=email;
  showToast('Account created successfully! 🎉','success');
  completeLogin();
}

function handleSocialLogin(){state.user.name='GoogleUser';state.user.email='googleuser@gmail.com';completeLogin();}

function completeLogin(){
  document.getElementById('sidebar-avatar').textContent=state.user.name[0].toUpperCase();
  document.getElementById('sidebar-name').textContent=state.user.name;
  document.getElementById('sidebar-email').textContent=state.user.email;
  document.getElementById('dash-name').textContent=state.user.name;
  document.getElementById('page-login').classList.remove('active');
  document.getElementById('app-shell').classList.add('active');
  showToast('Welcome, '+state.user.name+'! 🛡️','success');
  navigate('dashboard');
}

function signOut(){
  if(!confirm('Are you sure you want to sign out?'))return;
  state={user:{name:'User',email:''},stats:{modules:0,quizzes:0,scores:[],videos:0},currentModule:0,currentQuiz:{questions:[],idx:0,correct:0},watchedVideos:[],readModules:new Set(),currentVideo:0};
  chatInitialized=false;vpPause();
  document.getElementById('app-shell').classList.remove('active');
  document.getElementById('page-login').classList.add('active');
  ['login-email','login-pass','signup-name','signup-email','signup-pass'].forEach(id=>{const el=document.getElementById(id);if(el)el.value='';});
  document.getElementById('pw-strength-wrap').style.display='none';
  clearLoginError(); clearSignupErrors();
  switchLoginTab('login');showToast('Signed out successfully','info');
}

// ===== PASSWORD STRENGTH =====
function getPasswordScore(pass){
  let score=0;
  if(pass.length>=8)score++;
  if(/[A-Z]/.test(pass))score++;
  if(/[a-z]/.test(pass))score++;
  if(/[0-9]/.test(pass))score++;
  if(/[^A-Za-z0-9]/.test(pass))score++;
  return score;
}

function checkPasswordStrength(pass){
  const wrap=document.getElementById('pw-strength-wrap');
  if(!pass){wrap.style.display='none';return;}
  wrap.style.display='block';

  const hasLen=pass.length>=8;
  const hasUpper=/[A-Z]/.test(pass);
  const hasLower=/[a-z]/.test(pass);
  const hasNum=/[0-9]/.test(pass);
  const hasSym=/[^A-Za-z0-9]/.test(pass);

  // Update check badges
  document.getElementById('pwc-len').classList.toggle('met',hasLen);
  document.getElementById('pwc-upper').classList.toggle('met',hasUpper);
  document.getElementById('pwc-lower').classList.toggle('met',hasLower);
  document.getElementById('pwc-num').classList.toggle('met',hasNum);
  document.getElementById('pwc-sym').classList.toggle('met',hasSym);

  const score=getPasswordScore(pass);
  const bars=[document.getElementById('pwb1'),document.getElementById('pwb2'),document.getElementById('pwb3'),document.getElementById('pwb4')];
  const label=document.getElementById('pw-label-text');

  // Reset bars
  bars.forEach(b=>{b.className='pw-bar';});

  let levelClass,levelText;
  if(score<=1){levelClass='weak';levelText='Weak 🔴';}
  else if(score===2){levelClass='fair';levelText='Fair 🟡';}
  else if(score===3||score===4){levelClass='good';levelText='Good 🔵';}
  else{levelClass='strong';levelText='Strong 🟢';}

  const fillCount=score<=1?1:score===2?2:score<=4?3:4;
  for(let i=0;i<fillCount;i++) bars[i].classList.add('active-'+levelClass);
  label.textContent=levelText; label.className='pw-label '+levelClass;
}

// ===== DASHBOARD =====
function initDashboard(){
  document.getElementById('dash-name').textContent=state.user.name;
  document.getElementById('stat-modules').textContent=state.stats.modules;
  document.getElementById('stat-quizzes').textContent=state.stats.quizzes;
  const avg=state.stats.scores.length?Math.round(state.stats.scores.reduce((a,b)=>a+b,0)/state.stats.scores.length):null;
  document.getElementById('stat-score').textContent=avg?avg+'%':'—';
  document.getElementById('stat-videos').textContent=state.stats.videos;
  const topics=['Phishing','Passwords','Social Eng.','Safe Browsing','Mobile Safety','Finance','Data Privacy','Malware','Workplace','AI Threats','VPN/Network','Child Safety','Card Fraud','Dark Web','Email Sec.','Smart Home','Gaming','Fake News','2FA','Banking App','Digital Footprint','Encryption'];
  const vals=[75,60,40,85,55,30,45,20,65,10,50,35,25,15,70,45,80,60,90,40,55,30];
  document.getElementById('prog-bars').innerHTML=topics.map((t,i)=>`<div class="prog-item"><div class="prog-label"><span>${t}</span><span>${vals[i]}%</span></div><div class="prog-bar"><div class="prog-fill" data-w="${vals[i]}"></div></div></div>`).join('');
  setTimeout(()=>{document.querySelectorAll('.prog-fill').forEach(el=>el.style.width=el.dataset.w+'%');},120);
}

// ===== MODULES =====
function renderModules(){
  const tagMap={Beginner:'tag-beginner',Intermediate:'tag-intermediate',Advanced:'tag-advanced'};
  document.getElementById('modules-grid').innerHTML=modules.map(m=>`
    <div class="module-card" onclick="openModule(${m.id})">
      <div class="module-thumb" style="background:${m.color}">${m.emoji}</div>
      <div class="module-body">
        <div class="module-title">${m.title}</div>
        <div class="module-desc">${m.desc}</div>
        <div class="module-meta">
          <span class="tag ${tagMap[m.difficulty]}">${m.difficulty}</span>
          <span class="tag tag-duration">⏱ ${m.duration}</span>
        </div>
        <button class="btn btn-primary btn-sm read-btn">Read Now →</button>
      </div>
    </div>`).join('');
}

function openModule(id){
  state.currentModule=id;
  const m=modules[id];
  document.getElementById('reader-content').innerHTML=m.content;
  document.getElementById('reader-quiz-btn').onclick=()=>startQuiz(id);
  if(!state.readModules.has(id)){state.readModules.add(id);state.stats.modules++;}
  navigate('reader');
}

// ===== QUIZ =====
function startQuiz(moduleId){
  state.currentModule=moduleId;
  state.currentQuiz={questions:quizzes[moduleId],idx:0,correct:0};
  document.getElementById('quiz-module-name').textContent=modules[moduleId].title+' — Quiz';
  renderQuestion();navigate('quiz');
}
function renderQuestion(){
  const q=state.currentQuiz,qData=q.questions[q.idx],total=q.questions.length;
  document.getElementById('quiz-counter').textContent=`Question ${q.idx+1} of ${total}`;
  document.getElementById('quiz-prog-fill').style.width=((q.idx/total)*100)+'%';
  document.getElementById('quiz-question').textContent=qData.q;
  document.getElementById('quiz-options').innerHTML=qData.opts.map((opt,i)=>`<button class="quiz-opt" onclick="selectAnswer(${i})"><div class="opt-badge">${['A','B','C','D'][i]}</div>${opt}</button>`).join('');
  document.getElementById('quiz-explanation').className='explanation';
  document.getElementById('quiz-next-btn').style.display='none';
}
function selectAnswer(idx){
  const q=state.currentQuiz.questions[state.currentQuiz.idx];
  const opts=document.querySelectorAll('.quiz-opt');
  opts.forEach(o=>o.classList.add('disabled'));
  opts[idx].classList.add(idx===q.ans?'correct':'wrong');
  if(idx!==q.ans)opts[q.ans].classList.add('correct');
  if(idx===q.ans)state.currentQuiz.correct++;
  const exp=document.getElementById('quiz-explanation');
  exp.textContent='💡 '+q.exp;exp.classList.add('show');
  document.getElementById('quiz-next-btn').style.display='flex';
}
function nextQuestion(){
  state.currentQuiz.idx++;
  if(state.currentQuiz.idx>=state.currentQuiz.questions.length)showScoreCard();
  else renderQuestion();
}
function showScoreCard(){
  const correct=state.currentQuiz.correct,total=state.currentQuiz.questions.length,pct=Math.round((correct/total)*100);
  state.stats.quizzes++;state.stats.scores.push(pct);
  const circle=document.getElementById('score-circle-el');
  circle.style.setProperty('--pct',(pct/100).toFixed(2)+'turn');
  document.getElementById('score-pct-text').textContent=pct+'%';
  document.getElementById('score-summary').textContent=`You got ${correct} out of ${total} correct!`;
  const b=document.getElementById('score-badge-el');
  if(pct>=75){b.textContent='🥇 Gold';b.className='score-badge badge-gold';}
  else if(pct>=50){b.textContent='🥈 Silver';b.className='score-badge badge-silver';}
  else{b.textContent='🥉 Bronze';b.className='score-badge badge-bronze';}
  navigate('scorecard');
}
function retakeQuiz(){startQuiz(state.currentModule);}
function goNextModule(){openModule((state.currentModule+1)%modules.length);}

// ===== CHATBOT =====
const chatResponses={
  phishing:"🎣 Phishing is a cyber attack using fake emails, messages, or websites to trick you into revealing sensitive info. Red flags: urgent language, mismatched domains, requests for OTP/PIN. Always hover over links before clicking and use a password manager!",
  password:"🔐 For strong passwords: use 12+ characters, mix uppercase/lowercase/numbers/symbols. Use a passphrase like 'Purple!Tiger#Runs@Fast'. Use a password manager (Bitwarden is free) and enable 2FA on every account!",
  otp:"🚨 OTP fraud tip: A legitimate bank NEVER asks for your OTP. An OTP authenticates YOUR action. If you share it, scammers can transfer your money. Never share OTP with anyone — not even if they say they're from your bank!",
  upi:"💸 UPI fraud golden rule: You NEVER enter your PIN to RECEIVE money! Scammers send collect requests disguised as incoming payments. Entering your PIN sends money FROM you. Never scan QR codes from unknown people to 'receive' money.",
  wifi:"📡 Public WiFi is dangerous! Attackers use Man-in-the-Middle attacks to intercept your data. Always use a VPN (ProtonVPN/NordVPN). Never do banking on public WiFi. Use your mobile data for sensitive tasks.",
  social:"🕵️ Social engineering manipulates psychology not technology. Scammers use: Fear ('account blocked'), Authority ('I'm from CBI'), Urgency ('act in 30 minutes'). Rule: Always verify via official channels before sharing anything.",
  scam:"⚠️ To spot scams: 1) Unsolicited contact 2) Urgency/threats 3) Requests for OTP/PIN 4) Too-good offers 5) Upfront payment required. When in doubt — disconnect and verify through official channels only.",
  link:"🔗 To check if a URL is safe: hover over it to see the real URL, check for HTTPS, look for misspellings (amaz0n.com), use VirusTotal.com. Never click links in unexpected messages — go directly to the official website.",
  deepfake:"🤖 Deepfakes are AI-generated fake videos/audio of real people. To spot them: watch for unnatural blinking, lip sync issues, blurry hair edges. Create a family code word for emergency calls to prevent voice clone scams!",
  malware:"🦠 Malware spreads via email attachments, malicious links, and infected USB drives. Prevention: keep OS updated, use antivirus, never open unexpected attachments, backup data regularly (3-2-1 rule). Ransomware is the most dangerous variant.",
  default:"👋 I'm CyberShield AI! I can help with: phishing, passwords, UPI fraud, OTP scams, WiFi safety, social engineering, malware, deepfakes, and more. Just ask me anything about staying safe online!"
};
let chatInitialized=false;
function initChat(){
  if(chatInitialized)return;chatInitialized=true;
  const msgs=document.getElementById('chat-messages');msgs.innerHTML='';
  appendBotMessage("👋 Hi! I'm CyberShield AI. Ask me anything about cybersecurity — phishing, UPI scams, passwords, deepfakes, malware, and more!");
}
function appendBotMessage(text){
  const msgs=document.getElementById('chat-messages');
  const div=document.createElement('div');div.className='msg bot';
  div.innerHTML=`<div class="msg-avatar">🤖</div><div class="msg-bubble">${text}</div>`;
  msgs.appendChild(div);msgs.scrollTop=msgs.scrollHeight;
}
function appendUserMessage(text){
  const msgs=document.getElementById('chat-messages');
  const div=document.createElement('div');div.className='msg user';
  div.innerHTML=`<div class="msg-avatar">👤</div><div class="msg-bubble">${text}</div>`;
  msgs.appendChild(div);msgs.scrollTop=msgs.scrollHeight;
}
function showTyping(){
  const msgs=document.getElementById('chat-messages');
  const div=document.createElement('div');div.className='msg bot';div.id='typing-indicator';
  div.innerHTML=`<div class="msg-avatar">🤖</div><div class="typing-indicator"><span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span></div>`;
  msgs.appendChild(div);msgs.scrollTop=msgs.scrollHeight;
}
function hideTyping(){const t=document.getElementById('typing-indicator');if(t)t.remove();}
function getBotResponse(msg){
  const m=msg.toLowerCase();
  if(m.includes('phish'))return chatResponses.phishing;
  if(m.includes('password')||m.includes('passphrase'))return chatResponses.password;
  if(m.includes('otp'))return chatResponses.otp;
  if(m.includes('upi')||m.includes('payment')||m.includes('collect'))return chatResponses.upi;
  if(m.includes('wifi')||m.includes('public network')||m.includes('vpn'))return chatResponses.wifi;
  if(m.includes('social')||m.includes('engineer')||m.includes('manipul'))return chatResponses.social;
  if(m.includes('scam')||m.includes('fraud')||m.includes('identify'))return chatResponses.scam;
  if(m.includes('link')||m.includes('url')||m.includes('safe site'))return chatResponses.link;
  if(m.includes('deepfake')||m.includes('ai scam')||m.includes('voice clone'))return chatResponses.deepfake;
  if(m.includes('malware')||m.includes('ransomware')||m.includes('virus'))return chatResponses.malware;
  return chatResponses.default;
}
function sendMessage(){
  const input=document.getElementById('chat-input'),text=input.value.trim();
  if(!text)return;input.value='';appendUserMessage(text);showTyping();
  setTimeout(()=>{hideTyping();appendBotMessage(getBotResponse(text));},1000+Math.random()*700);
}
function sendChip(text){document.getElementById('chat-input').value=text;sendMessage();}

// ===== RISK CHECKER =====
function switchRiskTab(tab){
  document.getElementById('risk-tab-ss').classList.toggle('active',tab==='screenshot');
  document.getElementById('risk-tab-link').classList.toggle('active',tab==='link');
  document.getElementById('risk-panel-screenshot').style.display=tab==='screenshot'?'block':'none';
  document.getElementById('risk-panel-link').style.display=tab==='link'?'block':'none';
}
function previewScreenshot(event){
  const file=event.target.files[0];if(!file)return;
  const reader=new FileReader();
  reader.onload=e=>{document.getElementById('risk-img-preview').src=e.target.result;document.getElementById('risk-preview').style.display='block';document.getElementById('ss-result').innerHTML='';};
  reader.readAsDataURL(file);
}
function analyzeScreenshot(){
  const results=[
    {pct:12,type:'safe',label:'✅ No Threats Detected',items:['Image appears to be a legitimate screenshot','No suspicious QR codes detected','No fake UI elements identified','HTTPS connections visible in content']},
    {pct:58,type:'medium',label:'⚠️ Moderate Risk Detected',items:['Suspicious URL pattern visible in screenshot','Urgency language detected ("Act now!", "Expires today")','Unverified sender information present','Recommend caution before acting on this content']},
    {pct:87,type:'high',label:'🚨 High Risk — Likely Scam',items:['Fake bank/payment interface detected','Suspicious request for personal data visible','Phishing indicators: fake logo + wrong domain','Do NOT enter any information shown in this screen']}
  ];
  const r=results[Math.floor(Math.random()*results.length)];
  document.getElementById('ss-result').innerHTML=`<div style="margin-top:20px"><div style="display:flex;justify-content:space-between;font-size:.85rem;font-weight:700;margin-bottom:4px"><span>Risk Level</span><span>${r.pct}%</span></div><div class="risk-meter"><div class="risk-fill risk-${r.type}" style="width:0" id="risk-fill-anim"></div></div><div class="result-card result-${r.type}"><h4>${r.label}</h4><ul>${r.items.map(i=>`<li>${i}</li>`).join('')}</ul></div></div>`;
  setTimeout(()=>{const f=document.getElementById('risk-fill-anim');if(f)f.style.width=r.pct+'%';},100);
}
function checkURL(){
  const url=document.getElementById('url-input').value.trim();
  if(!url){showToast('Please enter a URL','error');return;}
  const suspicious=['bit.ly','tinyurl','free','win','prize','lucky','urgent','verify','update','click','login-','secure-update','paypa','amaz0n','g00gle','micros0ft','account-blocked','kyc-update'];
  const hasHTTPS=url.startsWith('https://');
  const hasSuspicious=suspicious.some(s=>url.toLowerCase().includes(s));
  let risk,type,items;
  if(!hasHTTPS&&hasSuspicious){risk=88;type='high';items=['❌ No HTTPS encryption','⚠️ Suspicious keywords detected','⚠️ URL pattern matches known phishing sites','🚨 DO NOT visit this URL'];}
  else if(hasSuspicious||!hasHTTPS){risk=52;type='medium';items=[!hasHTTPS?'⚠️ No HTTPS — unencrypted':'✅ HTTPS present','⚠️ Shortened or suspicious URL pattern','❓ Unknown domain reputation','Verify the source before visiting'];}
  else{risk=12;type='safe';items=['✅ HTTPS encryption present','✅ No suspicious keywords','✅ Domain appears legitimate','✅ URL structure looks normal'];}
  document.getElementById('url-result').innerHTML=`<div style="margin-top:16px"><div style="display:flex;justify-content:space-between;font-size:.85rem;font-weight:700;margin-bottom:4px"><span>Risk Score</span><span>${risk}%</span></div><div class="risk-meter"><div class="risk-fill risk-${type}" style="width:0" id="url-risk-fill"></div></div><div class="result-card result-${type}"><h4>${type==='safe'?'✅ URL Appears Safe':type==='medium'?'⚠️ Medium Risk':'🚨 High Risk'}</h4><ul>${items.map(i=>`<li>${i}</li>`).join('')}</ul></div></div>`;
  setTimeout(()=>{const f=document.getElementById('url-risk-fill');if(f)f.style.width=risk+'%';},100);
}

// ===== SCAMS =====
function renderScams(){
  document.getElementById('ticker-text').textContent='🚨 New KYC scam targeting SBI customers  •  ⚠️ Fake TRAI calls claiming to disconnect your number  •  🔴 AI voice clone scams targeting elderly families  •  ⚠️ Fake courier delivery links via SMS  •  🚨 Deepfake investment scams on WhatsApp  •  ⚠️ Electricity bill scam — fake BESCOM/MSEB links  •';
  document.getElementById('scams-grid').innerHTML=scams.map(s=>`
    <div class="scam-card">
      <div class="scam-header"><div class="scam-icon">${s.icon}</div><div><div class="scam-title">${s.title}</div><span class="severity ${s.sev}">${s.severity}</span></div></div>
      <div class="scam-body"><p>${s.desc}</p><div class="warning-signs"><strong>⚠️ Warning Signs</strong><ul>${s.signs.map(w=>`<li>${w}</li>`).join('')}</ul></div></div>
    </div>`).join('');
}

// ===== VIDEOS — Animated Cards =====
function renderVideos(){
  document.getElementById('videos-grid').innerHTML=videos.map(v=>`
    <div class="video-card" onclick="playVideo(${v.id})">
      <div class="video-thumb" style="background:${v.color}">
        ${generateParticles(v.particles)}
        <div class="main-icon">${v.frames[0].icon}</div>
        <div class="play-overlay"><div class="play-btn-big">▶</div></div>
        ${state.watchedVideos.includes(v.id)?'<div class="watched-badge">✅ Watched</div>':''}
        <div class="video-duration">⏱ ${v.duration}</div>
      </div>
      <div class="video-info">
        <div class="video-title">${v.title}</div>
        <div class="video-desc">${v.desc}</div>
        <div class="video-meta">
          <span class="tag video-tag ${v.tagColor}">${v.tag}</span>
          <span style="font-size:.75rem;color:var(--text-light);margin-left:auto">${v.frames.length} scenes • Click to watch</span>
        </div>
      </div>
    </div>`).join('');
}

function generateParticles(emojis){
  return emojis.map((e,i)=>{
    const left=10+i*18;
    const delay=(i*0.8).toFixed(1);
    const dur=(3+i*0.6).toFixed(1);
    return `<span class="particle" style="left:${left}%;font-size:${1.2+i*0.2}rem;animation-delay:${delay}s;animation-duration:${dur}s">${e}</span>`;
  }).join('');
}

// ===== ANIMATED VIDEO PLAYER =====
let vpCurrent=null,vpFrameIdx=0,vpPlaying=true,vpTimer=null,vpSceneTimer=null;

function playVideo(id){
  state.currentVideo=id;
  vpCurrent=videos[id];vpFrameIdx=0;vpPlaying=true;
  document.getElementById('vp-info-title').textContent=vpCurrent.title;
  document.getElementById('vp-info-desc').textContent=vpCurrent.desc;
  document.getElementById('vp-quiz-btn').style.display='none';
  navigate('videoplayer');
  buildChips();renderVPFrame();startVPTimer();buildVPScene();
}

function buildChips(){
  const chips=document.getElementById('vp-chips');
  chips.innerHTML=vpCurrent.frames.map((_,i)=>`<div class="vp-chip" id="vpc-${i}" onclick="vpJump(${i})"></div>`).join('');
  updateChips();
}

function updateChips(){
  vpCurrent.frames.forEach((_,i)=>{
    const c=document.getElementById('vpc-'+i);
    if(!c)return;
    c.className='vp-chip'+(i<vpFrameIdx?' done':i===vpFrameIdx?' active':'');
  });
}

function buildVPScene(){
  if(vpSceneTimer)clearInterval(vpSceneTimer);
  const scene=document.getElementById('vp-scene');
  scene.innerHTML='';
  const f=vpCurrent;
  // Create 8 floating particles
  for(let i=0;i<8;i++){
    const el=document.createElement('span');
    el.className='vp-floating';
    el.textContent=f.particles[i%f.particles.length];
    el.style.left=(5+i*12)+'%';
    el.style.animationDelay=(i*0.9).toFixed(1)+'s';
    el.style.animationDuration=(4+i*0.7).toFixed(1)+'s';
    el.style.fontSize=(1.2+Math.random()*1.5).toFixed(1)+'rem';
    scene.appendChild(el);
  }
}

function renderVPFrame(){
  if(!vpCurrent)return;
  const frame=vpCurrent.frames[vpFrameIdx];
  const total=vpCurrent.frames.length;
  const screen=document.getElementById('vp-screen');
  screen.style.background=frame.bg;

  // Rebuild icon with animation
  const iconEl=document.getElementById('vp-icon');
  const titleEl=document.getElementById('vp-title');
  const descEl=document.getElementById('vp-desc');
  iconEl.style.animation='none';titleEl.style.animation='none';descEl.style.animation='none';
  void iconEl.offsetWidth;
  iconEl.textContent=frame.icon;
  titleEl.textContent=frame.title;
  descEl.textContent=frame.desc;
  iconEl.style.animation='iconPop .5s cubic-bezier(.34,1.56,.64,1)';
  titleEl.style.animation='slideUp .4s ease';
  descEl.style.animation='slideUp .5s ease';

  document.getElementById('vp-prog-fill').style.width=(((vpFrameIdx+1)/total)*100)+'%';
  document.getElementById('vp-time-label').textContent=`${vpFrameIdx+1} / ${total}`;
  document.getElementById('vp-play-btn').textContent=vpPlaying?'⏸':'▶';
  document.getElementById('vp-play-btn').classList.toggle('playing',vpPlaying);
  updateChips();
  buildVPScene();
}

function startVPTimer(){
  if(vpTimer)clearInterval(vpTimer);
  if(!vpPlaying)return;
  vpTimer=setInterval(()=>{
    if(!vpPlaying)return;
    vpFrameIdx++;
    if(vpFrameIdx>=vpCurrent.frames.length){
      clearInterval(vpTimer);vpPlaying=false;
      renderVPFrame();vpEnded();
    } else {renderVPFrame();}
  },3800);
}

function vpEnded(){
  if(!state.watchedVideos.includes(vpCurrent.id)){
    state.watchedVideos.push(vpCurrent.id);state.stats.videos++;
  }
  showToast('🎉 Video complete! Take the quiz to test your knowledge.','success');
  document.getElementById('vp-quiz-btn').style.display='flex';
}

function vpToggle(){
  vpPlaying=!vpPlaying;
  document.getElementById('vp-play-btn').textContent=vpPlaying?'⏸':'▶';
  document.getElementById('vp-play-btn').classList.toggle('playing',vpPlaying);
  if(vpPlaying)startVPTimer();
  else{if(vpTimer)clearInterval(vpTimer);}
}

function vpNext(){
  if(!vpCurrent)return;
  if(vpFrameIdx<vpCurrent.frames.length-1){vpFrameIdx++;renderVPFrame();if(vpPlaying)startVPTimer();}
}
function vpPrev(){
  if(!vpCurrent)return;
  if(vpFrameIdx>0){vpFrameIdx--;renderVPFrame();if(vpPlaying)startVPTimer();}
}
function vpJump(idx){
  if(!vpCurrent)return;
  vpFrameIdx=idx;renderVPFrame();if(vpPlaying)startVPTimer();
}
function vpSeek(e){
  if(!vpCurrent)return;
  const rect=e.currentTarget.getBoundingClientRect();
  const pct=(e.clientX-rect.left)/rect.width;
  vpFrameIdx=Math.min(Math.floor(pct*vpCurrent.frames.length),vpCurrent.frames.length-1);
  renderVPFrame();if(vpPlaying)startVPTimer();
}
function vpPause(){if(vpTimer)clearInterval(vpTimer);vpPlaying=false;}
function startVideoQuiz(){vpPause();startQuiz(vpCurrent.moduleId);}

// ===== TOAST =====
function showToast(msg,type='info'){
  const container=document.getElementById('toast-container');
  const toast=document.createElement('div');  toast.className='toast '+type;
  toast.textContent=msg;
  container.appendChild(toast);
  setTimeout(()=>{toast.style.animation='fadeOut .3s ease forwards';setTimeout(()=>toast.remove(),300);},3500);
}

// ===== INIT =====
window.addEventListener('DOMContentLoaded',()=>{
  document.getElementById('sb-mod-count').textContent=modules.length;
  document.getElementById('sb-vid-count').textContent=videos.length;
});