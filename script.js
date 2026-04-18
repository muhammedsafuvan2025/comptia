// ─────────────────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────────────────
const DOMS=[
  {id:'all',label:'All Domains'},
  {id:'d1',label:'D1 Operating Systems',short:'OS'},
  {id:'d2',label:'D2 Security',short:'Security'},
  {id:'d3',label:'D3 Troubleshooting',short:'Troubleshoot'},
  {id:'d4',label:'D4 Ops & Procedures',short:'Ops'},
];

const FC=[
  // DOMAIN 1
  {d:'d1',q:'What are the four Windows editions tested in 220-1202?',a:'Home - no BitLocker, no domain join, no gpedit, no RDP host, no Hyper-V\nPro - adds BitLocker, domain join, gpedit.msc, RDP host, Hyper-V\nPro for Workstations - adds ReFS, persistent memory, 4 CPUs, 6TB RAM\nEnterprise - adds AppLocker, DirectAccess, volume licensing\n\nWindows 11 requirements: UEFI + TPM 2.0 + 64-bit CPU + 4GB RAM + 64GB storage'},
  {d:'d1',q:'What is the difference between a workgroup and a domain?',a:'Workgroup: peer-to-peer, each machine manages its own accounts, no central auth, max ~20 PCs.\n\nDomain: centralized via Active Directory (AD) on a Domain Controller (DC). Single sign-on, Group Policy, centralized user management, audit trails.'},
  {d:'d1',q:'Name all filesystem types tested in 220-1202.',a:'NTFS - Windows default, permissions, journaling, EFS encryption, large files\nFAT32 - cross-platform, max 4GB file size, no permissions\nexFAT - flash drives, large files, cross-platform, no journaling\nReFS - Resilient FS, data integrity, Pro for Workstations only\next3/ext4 - Linux native\nAPFS - Apple File System, macOS/iOS, SSD-optimized'},
  {d:'d1',q:'What are the key Windows administrative tools?',a:'taskmgr - Task Manager: processes, performance, startup, users\neventvwr.msc - Event Viewer: Application, Security, System, Setup logs\ndiskmgmt.msc - Disk Management: partition, format, assign drive letters\ndevmgmt.msc - Device Manager: drivers, hardware status\nservices.msc - Services: start/stop/configure all services\nmsconfig - System Configuration: boot options, startup, safe mode\nregedit - Registry Editor: 5 hives\nsecpol.msc - Local Security Policy: password, lockout, audit\nlusrmgr.msc - Local Users and Groups'},
  {d:'d1',q:'What is the Windows installation process and upgrade paths?',a:'Boot methods: USB, optical, PXE network, internal drive partition\nInstall types: Clean install (wipes), In-place upgrade (preserves data/apps), Image deployment (MDT/WDS), Repair installation\n\nUpgrade paths (same architecture only):\nHome to Pro: supported in-place\nPro to Enterprise: license change\nCross-architecture (32-bit to 64-bit): clean install required\nCannot downgrade in-place'},
  {d:'d1',q:'What is the difference between MBR and GPT partitioning?',a:'MBR (Master Boot Record): legacy BIOS, max 4 primary partitions, max 2TB per disk\n\nGPT (GUID Partition Table): UEFI-based, 128 partitions, supports >2TB, backup partition table at disk end\n\nWindows 11 requires UEFI/GPT. BitLocker works on both.\nConvert without data loss: mbr2gpt /convert /allowFullOS'},
  {d:'d1',q:'What are Windows startup control locations?',a:'Task Manager > Startup tab - enable/disable items, see startup impact\nmsconfig - boot options (safe mode, no GUI boot), service management\nservices.msc - Automatic, Manual, Disabled, Automatic Delayed Start\nTask Scheduler - time/event-based tasks (malware common here)\nStartup folder - %AppData%\\Microsoft\\Windows\\Start Menu\\Programs\\Startup\nRegistry - HKLM/HKCU\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run'},
  {d:'d1',q:'What is the Windows Registry and its 5 hives?',a:'Hierarchical database storing Windows configuration. Edit with regedit.exe.\nALWAYS export backup before changes: reg export key backup.reg\n\nHKLM - system-wide settings, hardware, all-users software\nHKCU - current logged-in user preferences\nHKCR - file associations and COM objects\nHKU - all loaded user profiles\nHKCC - current hardware profile (subset of HKLM)\n\nValue types: REG_SZ (string), REG_DWORD (32-bit int), REG_BINARY, REG_MULTI_SZ'},
  {d:'d1',q:'What are Control Panel vs Settings in modern Windows?',a:'Control Panel: legacy interface, all options still accessible\nKey tools: Device Manager, Programs and Features, Network and Sharing Center, User Accounts, Windows Defender Firewall, Administrative Tools\n\nSettings app (Win10/11): modern UI for daily use\nKey areas: System, Accounts, Update and Security, Privacy, Apps, Devices\n\nBoth exist in parallel. Settings is primary in Win11 but Control Panel is still tested.'},
  {d:'d1',q:'What is Group Policy and how is it applied?',a:'Centralized Windows setting management for domain environments via Group Policy Objects (GPOs).\n\nApplication order (LSDOU - later overrides earlier):\nLocal > Site > Domain > Organizational Unit\n\ngpedit.msc - local Group Policy editor (non-domain, Pro+ only)\nGPMC - Group Policy Management Console (domain)\ngpupdate /force - immediately reapply all policies\ngpresult /r - show resultant policy applied to current user/machine'},
  {d:'d1',q:'What is Hyper-V and what editions support it?',a:'Microsoft built-in Type 1 hypervisor (bare-metal). Available on Pro, Pro for Workstations, Enterprise - NOT Home.\n\nRequirements: 64-bit CPU with SLAT support, 4GB+ RAM, virtualization enabled in BIOS (Intel VT-x or AMD-V)\n\nType 1 (bare-metal): Hyper-V, VMware ESXi, Xen - run directly on hardware\nType 2 (hosted): VirtualBox, VMware Workstation - run on host OS'},
  {d:'d1',q:'What are the key macOS features tested?',a:'Finder - file manager (like Windows Explorer)\nTerminal - command-line shell (bash/zsh), POSIX-compliant\nTime Machine - built-in backup to external drive\nFileVault - full-disk encryption (AES-128 XTS)\nDisk Utility - format, partition, repair, SMART status\nForce Quit (Cmd+Opt+Esc) - kill frozen apps\nSpotlight (Cmd+Space) - system-wide search\niCloud - cloud sync for files, settings, Keychain\nbrew (Homebrew) - third-party package manager for CLI tools'},
  {d:'d1',q:'What are key Linux features tested in 220-1202?',a:'Shell/terminal - command-line interface (bash default)\nPackage managers: apt/apt-get (Debian/Ubuntu), yum (RHEL/CentOS)\nFilesystem: ext3/ext4, mount points instead of drive letters\nFile permissions: rwxr-xr-x format, chmod to change, chown for ownership\nSamba - allows Linux to share files with Windows via SMB protocol\nBest practices: strong passwords, restrict root, disable unused services, monitor logs'},
  {d:'d1',q:'What are iOS vs Android key differences?',a:'iOS (Apple): closed ecosystem, App Store only, iCloud backup, MDM via Apple Business Manager, no sideloading by default\n\nAndroid (Google): open ecosystem, Google Play + APK sideloading (security risk), Google Drive backup, Android Enterprise MDM, variety of manufacturers\n\nBoth: OTA updates, MDM remote wipe, per-app permissions, biometrics, device encryption when passcode set, VPN support'},
  {d:'d1',q:'What are cloud-based productivity tools tested?',a:'Microsoft 365 (Office 365): Word, Excel, PowerPoint, Teams, OneDrive - cloud-hosted, subscription model, admin console for user management\n\nGoogle Workspace: Docs, Sheets, Slides, Drive, Gmail, Meet - browser-based, collaboration-first\n\nKey concepts: SSO (Single Sign-On), data sync across devices, real-time collaboration, admin portal, licensing management, conditional access'},

  // DOMAIN 2
  {d:'d2',q:'What are the core security measures in 220-1202?',a:'Authentication: passwords, PINs, biometrics, smart cards, tokens\nMFA: something you KNOW + something you HAVE + something you ARE\nPrinciple of least privilege: minimum permissions for the job\nAccount lockout: lock after N failed attempts\nEndpoint hardening: patch OS/apps, enable firewall, AV/EDR, disable unused services\nFull-disk encryption: BitLocker (Windows), FileVault (macOS)\nSecure boot: prevents unauthorized OS from loading at startup'},
  {d:'d2',q:'What is the AAA security framework?',a:'Authentication (AuthN) - proving WHO you are\nMethods: password, biometric, smart card, hardware token, certificate\n\nAuthorization (AuthZ) - determining WHAT you can access after authentication\nMethods: NTFS permissions, RBAC, group membership, ACLs\n\nAccounting - tracking WHAT you did\nMethods: audit logs, Event Viewer Security log, SIEM systems\n\nAll three required for complete access control.'},
  {d:'d2',q:'What is BitLocker and what does it require?',a:'Windows full-disk encryption using AES 128/256-bit.\n\nRequires: TPM chip v1.2+ AND Windows Pro/Enterprise/Education\n\nBitLocker To Go - encrypts removable USB drives\n\nRecovery key MUST be backed up - losing it with no recovery key = permanent data loss\n\nEFS (Encrypting File System) - file-level encryption, NTFS only, tied to user account, complementary to BitLocker'},
  {d:'d2',q:'What are NTFS permissions and how do they combine with Share permissions?',a:'NTFS permissions: Full Control, Modify, Read and Execute, List Folder Contents, Read, Write\nApply locally AND over the network. Supports inheritance.\n\nShare permissions: Full Control, Change, Read\nApply ONLY over the network. Simpler.\n\nCombined access rule: most restrictive of NTFS and Share wins\n\nExplicit Deny ALWAYS overrides Allow, regardless of other permissions.'},
  {d:'d2',q:'What is UAC and why does it matter?',a:'User Account Control - prompts for elevation when admin rights are needed, preventing silent privilege escalation by malware.\n\nAdmin account: gets consent prompt (Yes/No dialog)\nStandard user: must enter admin credentials to elevate\n\nNever disable UAC in production - significantly increases attack surface.\n\nRelated: Standard user accounts for daily work (not admin) is a best practice regardless of UAC.'},
  {d:'d2',q:'What wireless security protocols must you know cold?',a:'WEP - 24-bit IV + RC4, completely broken, never use\nWPA-TKIP - improved IV but RC4 still used, deprecated\nWPA2-AES/CCMP - current standard, AES-128, vulnerable to KRACK (patch it)\nWPA3-SAE - latest, SAE replaces PSK, no offline dictionary attacks, forward secrecy\nWPS PIN - 8-digit PIN, brute-forceable design flaw, DISABLE IT always\n\nRemember: WEP=broken, WPS=disable, WPA3=best'},
  {d:'d2',q:'Name ALL social engineering attack types tested.',a:'Phishing - fake email with malicious link or attachment\nVishing - voice/phone call social engineering\nSmishing - SMS text-based phishing\nSpear phishing - targeted phishing at specific individual or org\nWhaling - spear phishing targeting executives (CEO, CFO)\nQR code phishing - malicious QR codes directing to fake sites\nTailgating/piggybacking - physically following authorized person into secure area\nShoulder surfing - watching someone type credentials\nImpersonation - pretending to be IT, vendor, or authority\nDumpster diving - searching discarded documents for sensitive info'},
  {d:'d2',q:'What network-based threats are on the 220-1202?',a:'DoS - Denial of Service, flood from single source to overwhelm target\nDDoS - Distributed DoS, flood from many sources (botnet)\nEvil twin - rogue AP mimicking legitimate network SSID to intercept traffic\nZero-day - exploit for unknown/unpatched vulnerability (no defense until patched)\nSpoofing - faking IP, MAC, or email address\nOn-path attack (MITM) - intercepting communication between two parties\nBrute force - trying all possible password combinations\nDictionary attack - using wordlist of common passwords'},
  {d:'d2',q:'What is data destruction? Which methods work on SSDs?',a:'HDD methods: Overwriting (DoD 5220.22-M), Degaussing (magnetic field), Physical shredding\n\nSSD methods: ATA Secure Erase command, Manufacturer secure erase tool, Encryption + wipe, Physical shredding\n\nDEGAUSSING DOES NOT WORK ON SSDs - SSDs store data electrically (NAND flash), not magnetically\n\nSecure disposal requires: certificate of destruction for compliance (HIPAA, SOX, PCI-DSS)'},
  {d:'d2',q:'What are modern security tools tested in 220-1202?',a:'Antivirus/Anti-malware - signature + heuristic scanning, real-time protection\nEDR (Endpoint Detection and Response) - advanced agent, behavioral analysis, threat hunting, automated response\nMDR (Managed Detection and Response) - outsourced EDR service with human analysts\nXDR (Extended Detection and Response) - cross-platform: endpoints + network + cloud in one platform\nEmail security gateways - filter spam, phishing, malicious attachments\nWindows Defender Antivirus - built-in, managed via Intune or SCCM'},
  {d:'d2',q:'What is Zero Trust security?',a:'"Never trust, always verify" - assume breach at all times, verify every request.\n\nKey principles:\n- Verify explicitly: always authenticate and authorize, every time\n- Use least privilege: just-in-time access, just-enough-access\n- Assume breach: limit blast radius, encrypt everything, monitor actively\n\nContrast with perimeter security: old model assumed internal traffic was safe - Zero Trust treats ALL traffic as untrusted regardless of source.'},
  {d:'d2',q:'What is symmetric vs asymmetric encryption?',a:'Symmetric - ONE shared key encrypts and decrypts. Fast. Used for bulk data.\nExamples: AES-128, AES-256, DES (broken), 3DES (deprecated)\nProblem: key distribution - how do you securely share the key?\n\nAsymmetric - KEY PAIR: public key encrypts/verifies, private key decrypts/signs. Slow.\nExamples: RSA, ECC, Diffie-Hellman\nSolves key exchange problem.\n\nIn TLS/HTTPS: asymmetric handshake exchanges a symmetric session key, then symmetric for speed.'},
  {d:'d2',q:'What are digital certificates and PKI?',a:'Digital certificate - binds a public key to an identity, signed by a Certificate Authority (CA)\nContents: subject CN, public key, issuer, validity dates, serial number, CA digital signature\n\nPKI hierarchy: Root CA > Intermediate CA > End-entity certificate\n\nTrust comes from root CAs pre-installed in OS/browser trust store\n\nCertificate error in browser could mean: wrong date/time on client, expired cert, self-signed cert, or on-path (MITM) attack - investigate!'},
  {d:'d2',q:'What are the main access control models?',a:'DAC (Discretionary) - owner controls who accesses their resources. Windows NTFS default.\nMAC (Mandatory) - system enforces based on classification labels (Top Secret, Secret). Government/military.\nRBAC (Role-Based) - permissions assigned to roles, users assigned roles. Enterprise standard.\nABAC (Attribute-Based) - access based on user, resource, and environment attributes. Most flexible.\nRule-based - access based on specific rules (firewall rules, time-of-day restrictions).'},
  {d:'d2',q:'What are SOHO network security hardening steps?',a:'1. Change default admin username AND password on router\n2. Disable WPS - PIN is brute-forceable\n3. Use WPA3 if supported, otherwise WPA2-AES. Never WEP or TKIP.\n4. Update router firmware regularly\n5. Enable router firewall\n6. Disable remote management unless required\n7. Segment IoT devices on guest network or separate VLAN\n8. Change default SSID (generic names reveal manufacturer)\n9. Enable guest network for visitors (isolated from main LAN)'},
  {d:'d2',q:'What is the difference between IDS and IPS?',a:'IDS (Intrusion Detection System) - PASSIVE. Monitors and ALERTS only. Does not block.\nTypes: NIDS (network-based), HIDS (host-based)\n\nIPS (Intrusion Prevention System) - ACTIVE. Monitors AND BLOCKS inline.\nSits in the traffic path.\n\nDetection methods:\nSignature-based - known attack patterns, must update signatures regularly\nAnomaly-based - detects deviation from baseline, can catch zero-days but more false positives\n\nEDR is the modern host-based equivalent with behavioral analysis.'},

  // DOMAIN 3
  {d:'d3',q:'What are common Windows boot issues and their fixes?',a:'No POST - hardware failure, check RAM, GPU, power connections\nMissing OS error - corrupt MBR/boot sector, run bootrec /fixmbr, /fixboot, /rebuildbcd from WinRE\nBSOD (Blue Screen of Death) - note stop code, check Event Viewer, update/rollback drivers, test RAM\nSafe Mode - minimal drivers, no startup items, use to remove malware or bad drivers\nStartup Repair (WinRE) - automated fix for common boot problems\nSystem Restore - rollback to restore point, does NOT affect personal files'},
  {d:'d3',q:'What are the bootrec commands and what does each fix?',a:'All run from WinRE Command Prompt (boot from USB or 3 failed boots):\n\nbootrec /fixmbr - rewrites Master Boot Record, removes MBR malware\nbootrec /fixboot - rewrites active partition boot sector\nbootrec /scanos - scans all disks for Windows installs, adds to boot list\nbootrec /rebuildbcd - rebuilds Boot Configuration Data from scratch\n\nRun in order: fixmbr > fixboot > rebuildbcd for maximum coverage'},
  {d:'d3',q:'What is the Windows Recovery Environment (WinRE)?',a:'Stripped-down Windows for repair. Contains:\n- Startup Repair (automated)\n- System Restore (rollback)\n- System Image Recovery (from backup)\n- Command Prompt (manual repair)\n- Reset this PC (reinstall option)\n\nAccess: Shift+Restart > Troubleshoot > Advanced Options\nOR: boot from Windows USB > Repair your computer\nOR: 3 consecutive failed boots triggers automatically\n\nCommand Prompt in WinRE runs as System account.'},
  {d:'d3',q:'What are common BSOD stop codes?',a:'0x0000007B - INACCESSIBLE_BOOT_DEVICE: boot controller driver missing or corrupt, wrong boot disk\n0x00000024 - NTFS_FILE_SYSTEM: NTFS corruption, run chkdsk /f /r\n0x0000007E - SYSTEM_THREAD_EXCEPTION: driver error, check Event Viewer System log\n0xC000021A - Windows subsystem failure: corrupt SAM or SYSTEM hive\n0x00000050 - PAGE_FAULT_IN_NONPAGED_AREA: bad RAM or driver, run Memory Diagnostics\n\nGeneral: note code > Event Viewer > check drivers > run sfc/dism > test RAM'},
  {d:'d3',q:'What are malware infection symptoms?',a:'Unexpected pop-ups and browser redirects\nHomepage or default search engine changed without user action\nAntivirus disabled or unable to update\nUnknown processes with high CPU, RAM, or network usage\nPerformance severely degraded\nFiles encrypted or renamed with strange extensions\nUnauthorized account changes or new admin accounts appearing\nUnusual outbound network traffic at odd hours\nNew toolbars or browser extensions not installed by user\nTask Scheduler showing unknown scheduled tasks'},
  {d:'d3',q:'What are common application troubleshooting steps?',a:'App crashes: Event Viewer > Application log > find error ID and crash details\nMissing DLL: reinstall app, or install Visual C++ redistributables / .NET Framework\nCompatibility issue: right-click exe > Properties > Compatibility > run as older Windows version\nHigh CPU/RAM: Task Manager > End process or update/reinstall app\nForce kill: taskkill /im app.exe /f (Windows) or Cmd+Opt+Esc (macOS)\nClean reinstall: uninstall > delete %AppData%\\AppName folder > reinstall fresh\nDriver conflict: Device Manager > yellow exclamation mark > update or rollback driver'},
  {d:'d3',q:'What are common network troubleshooting steps?',a:'1. Physical: cable lights, try different cable/port, check Wi-Fi signal\n2. IP config: ipconfig - if APIPA 169.254.x.x then DHCP failed\n3. Loopback: ping 127.0.0.1 - confirms local TCP/IP stack working\n4. Default gateway: ping gateway IP - tests local LAN connectivity\n5. External IP: ping 8.8.8.8 - tests internet routing, bypasses DNS\n6. DNS: ping google.com - if step 5 works but this fails, DNS issue\n7. ipconfig /flushdns - clear stale DNS cache\n8. tracert - find which hop drops packets'},
  {d:'d3',q:'What are mobile device troubleshooting steps?',a:'App crashing: clear app cache/data > update > reinstall\nDevice frozen: force restart\n  iPhone: Volume Up + Volume Down briefly, then hold Side button\n  Android: hold Power + Volume Down\nNo cellular: toggle airplane mode, check carrier settings, reseat SIM\nBattery draining: check background apps, location services, screen brightness, battery health\nWi-Fi issues: forget network > reconnect, or reset network settings\nBluetooth fails: forget device > pairing mode > re-pair\nFactory reset: LAST RESORT, back up first. Settings > General > Reset (iOS) or Factory Reset (Android)'},
  {d:'d3',q:'What are printer troubleshooting steps?',a:'Cannot print: verify online (not "Use Printer Offline"), cable/Wi-Fi, default printer set correctly\n\nPrint queue stuck: services.msc > Print Spooler > Stop > delete all files in C:\\Windows\\System32\\spool\\PRINTERS > Start\n\nGarbled output: wrong driver, uninstall and reinstall correct driver from manufacturer website\n\nLaser streaks/lines: dirty drum or depleted toner, replace cartridge, run cleaning page\n\nInkjet gaps/streaks: clogged nozzles, run print head cleaning utility\n\nPaper jams: remove gently, check for torn pieces, clean rollers with isopropyl alcohol'},
  {d:'d3',q:'What are common PC security troubleshooting symptoms?',a:'Pop-ups everywhere: adware or browser hijack, run malware scan\nSlow performance: check startup items, Task Manager processes, run sfc /scannow\nUnknown network connections: netstat -an, check unexpected LISTENING ports\nAccounts locked out: Event Viewer Security log, Event ID 4625 (failed login)\nBrowser redirects: check extensions, hosts file, proxy settings\nCertificate errors: wrong date/time, or on-path (MITM) attack\nRansomware: disconnect from network IMMEDIATELY, do not pay, restore from clean backup'},
  {d:'d3',q:'What are the Safe Mode options and when to use each?',a:'Safe Mode (Minimal): only essential drivers, no networking, no startup items\n  Use for: removing malware, rolling back bad drivers, fixing startup crashes\n\nSafe Mode with Networking: adds network drivers\n  Use for: downloading AV tools, updating definitions during cleanup\n\nSafe Mode with Command Prompt: boots directly to CMD\n  Use for: advanced repair commands when GUI not needed\n\nAccess: F8 (legacy), msconfig > Boot > Safe boot, Shift+Restart > Startup Settings'},

  // DOMAIN 4
  {d:'d4',q:'What is the change management process?',a:'1. Request - document scope, risk, rollback plan, business justification\n2. Review - Change Advisory Board (CAB) evaluates risk and impact\n3. Approve - authorized sign-off\n4. Test - implement in staging/dev environment first\n5. Implement - deploy in maintenance window with rollback plan ready\n6. Verify - confirm success, test full functionality\n7. Document - record results, config changes, lessons learned\n\nChange types: Standard (pre-approved, routine), Normal (requires CAB), Emergency (expedited, retroactive approval)'},
  {d:'d4',q:'What backup types must you know?',a:'Full - ALL data, slowest backup, fastest restore, most storage\nIncremental - changes since LAST backup (any type), fastest backup, slowest restore (need full + ALL incrementals)\nDifferential - changes since LAST FULL, medium speed, faster restore than incremental (need full + LATEST diff only)\nSnapshot - point-in-time copy, used in virtualization\n\n3-2-1 Rule: 3 copies, 2 different media types, 1 offsite or cloud\n\nRTO - max acceptable downtime (how long can we be down?)\nRPO - max acceptable data loss in time (= backup frequency)\nMTTR - Mean Time To Repair\nMTBF - Mean Time Between Failures'},
  {d:'d4',q:'What documentation must IT technicians maintain?',a:'Network diagrams - logical (IP addressing, topology) and physical (cable runs, rack layout)\nAsset inventory - hardware/software/license tracking with serial numbers\nConfiguration baselines - documented known-good system states\nSOPs (Standard Operating Procedures) - step-by-step procedures for common tasks\nChange log - record of all changes with timestamps and responsible party\nIncident reports - what happened, what was done, root cause, recommendations\nKnowledge base - searchable articles for known issues and fixes\nChain of custody - forensic documentation for evidence handling'},
  {d:'d4',q:'What is the CompTIA 6-step troubleshooting methodology?',a:'1. Identify the problem - gather symptoms, ask user questions, check logs, reproduce the issue\n2. Establish a theory of probable cause - consider obvious causes first\n3. Test the theory - if confirmed proceed; if not, establish new theory or escalate\n4. Establish a plan of action - resolve the issue, identify potential side effects\n5. Implement the solution or escalate - fix it or hand off with full documentation\n6. Verify full system functionality - confirm fix worked, prevent recurrence\n7. Document findings - what was wrong, what was done, result (sometimes listed as step 6 with verify)'},
  {d:'d4',q:'What are safety and environmental procedures?',a:'ESD: anti-static wrist strap + mat + bags, never touch PCB traces or pins\nLOTO (Lockout/Tagout): mandatory before working on powered equipment\nBattery safety: lithium batteries can cause fire, never puncture, proper disposal only\nCRT monitors: contain lead, certified e-waste recycler required\nLaser toner: do not inhale, manufacturer recycling program\nFire: Class C (electrical) = CO2, dry chemical, or clean agent ONLY, never water\nLifting: bend knees, keep load close to body, team lift for >50 lbs\nSDS/MSDS: Safety Data Sheet required for any chemical on-site (OSHA)'},
  {d:'d4',q:'What are physical security controls?',a:'Badge/key card access - controlled entry with full audit trail of who entered when\nMan-trap (airlock) - two-door entry, only one opens at a time, prevents tailgating\nCCTV - video surveillance, deterrent and evidence\nCable locks - Kensington lock, secures laptops to desks\nAsset tags - barcode/RFID for hardware tracking\nClean desk policy - sensitive info locked away when not in use\nPrivacy screens - prevent shoulder surfing on monitors\nServer room locks - physical security for critical infrastructure'},
  {d:'d4',q:'What are scripting basics in 220-1202 V15?',a:'PowerShell (.ps1) - Windows management, AD automation, task scheduling\n  Execution policy: Restricted (default), RemoteSigned (allow local scripts), Bypass\nBash (.sh) - Linux/macOS automation, file operations, cron jobs\nPython (.py) - cross-platform, data manipulation, automation, APIs\nBatch (.bat) - legacy Windows, simple CMD automation\n\nKey uses: user provisioning, patch deployment, log parsing, backup scripts, scheduled tasks\n\nGet-ExecutionPolicy / Set-ExecutionPolicy RemoteSigned'},
  {d:'d4',q:'What is a ticketing system and key fields?',a:'Software tracking support requests from open to resolution.\n\nCore fields: Ticket ID, timestamp, requester, category, priority, status, assigned tech, SLA timer, escalation path, resolution notes, root cause\n\nPriority levels: P1 Critical (15min response/1hr resolve), P2 High, P3 Medium, P4 Low (next business day)\n\nSLA (Service Level Agreement): contractual response and resolution time targets\n\nCommon tools: ServiceNow, Jira Service Management, Zendesk, Freshdesk, Remedy'},
  {d:'d4',q:'What are professionalism and communication standards?',a:'Active listening: take notes, do not interrupt, restate issue to confirm understanding\nClear communication: avoid jargon with end users, tailor explanation to their level\nSet expectations: give realistic timelines, update user on progress\nFollow up: confirm issue is resolved, check user satisfaction\nPrivacy: handle all user data per policy, never share without authorization\nEthics: access only what is needed, report suspicious activity\nPunctuality: if late, contact customer in advance\nProfessional appearance: match environment dress code'},
  {d:'d4',q:'What are incident response procedures?',a:'Order: Identify > Contain > Eradicate > Recover > Document\nMemory: I Can Eat Raw Dumplings\n\nIdentify: confirm incident, determine scope\nContain: isolate affected systems, disconnect from network (do NOT power off - preserve RAM evidence)\nEradicate: remove malware, close vulnerability\nRecover: restore from clean backup, patch, re-enable services\nDocument: full incident report, chain of custody, lessons learned, management notification\n\nForensics: preserve evidence - disk images, memory dumps, logs'},
  {d:'d4',q:'What are asset management best practices?',a:'Asset tags: barcode or RFID labels on all hardware\nAsset database: make, model, serial, purchase date, warranty, location, assigned user\nSoftware license tracking: seats purchased vs deployed, audit regularly\nBaseline configuration: documented known-good state for all systems\nEOL (End of Life) tracking: plan replacements before vendor support ends\nChain of custody: documented record of all device/evidence possession\nSecure disposal: certificate of destruction required for drives with sensitive data'},
  {d:'d4',q:'What are environmental controls for server rooms?',a:'Temperature: 65-75 deg F (18-24 deg C)\nHumidity: 40-60% relative humidity (too low = ESD risk, too high = condensation)\nHot/cold aisle containment: cold air in front of rack, hot air out rear, alternating rows\nUPS (Uninterruptible Power Supply): battery backup for short outages + surge suppression\nGenerator: extended outage coverage, requires fuel and maintenance schedule\nPDU (Power Distribution Unit): distributes and monitors power to rack equipment\nFire suppression: clean agent (FM-200/Inergen), not water or CO2 in occupied spaces'},
];

const QZ=[
  {d:'d2',q:'A user receives an urgent email claiming to be from "IT Support" with a link to reset their password. The link leads to a site that looks identical to the company portal. What type of attack is this?',opts:['Vishing','Spear phishing','Shoulder surfing','Tailgating'],ans:1,exp:'Spear phishing is targeted phishing aimed at a specific individual or organisation, using specific details to make the request seem legitimate. Generic phishing casts a wide net. Vishing is voice-based. This is spear phishing because it targets a company employee specifically.'},
  {d:'d2',q:'A company is decommissioning SSDs containing confidential HR data. Which data destruction method is completely ineffective for SSDs?',opts:['Physical shredding','ATA Secure Erase','Degaussing','Encryption then wiping'],ans:2,exp:'Degaussing uses powerful magnetic fields to erase magnetically-stored data. SSDs store data in NAND flash (electrically), so magnetic fields have zero effect. For SSDs: use ATA Secure Erase, manufacturer tools, encryption + wipe, or physical destruction.'},
  {d:'d1',q:'A Windows 10 workstation cannot join a domain. The OS edition is confirmed as Windows 10 Home. What is the correct solution?',opts:['Upgrade to Windows 10 Pro','Install the Active Directory agent','Enable domain join in Local Group Policy','Add the domain in Network Settings'],ans:0,exp:'Domain join requires Windows 10/11 Pro, Enterprise, or Education. Home edition does NOT support domain join, gpedit.msc, BitLocker, or Hyper-V. The only fix is upgrading the edition.'},
  {d:'d3',q:'A user boots their PC and gets "Operating System not found." The disk is confirmed healthy. What is the FIRST command to run from WinRE?',opts:['sfc /scannow','bootrec /fixmbr','chkdsk /r','diskpart then clean'],ans:1,exp:'A missing OS error typically indicates a corrupted MBR. bootrec /fixmbr rewrites the MBR without affecting data. Run in order: /fixmbr, /fixboot, /rebuildbcd. Never run diskpart clean without a backup - it wipes the entire disk.'},
  {d:'d4',q:'Per change management best practice, what must be prepared BEFORE implementing a change to a production server?',opts:['End-user notification only','A rollback plan','A new full backup of all servers','CAB approval email'],ans:1,exp:'A rollback plan is mandatory before implementation - it defines exactly how to reverse the change if something goes wrong. CAB approval happens earlier in the process. A rollback plan must be ready and tested before the change window opens.'},
  {d:'d2',q:'Which wireless standard uses SAE (Simultaneous Authentication of Equals) to eliminate offline dictionary attacks?',opts:['WPA2-AES','WEP','WPA-TKIP','WPA3'],ans:3,exp:'WPA3 replaced PSK with SAE, which eliminates offline dictionary attacks and provides forward secrecy. WPA2 used the 4-way handshake vulnerable to KRACK. WEP is completely broken. WPA-TKIP is deprecated. WPA3 is the correct modern answer.'},
  {d:'d3',q:'A technician runs sfc /scannow and gets "Windows Resource Protection found corrupt files but was unable to fix some of them." What should they do NEXT?',opts:['Run chkdsk /r','Run dism /online /cleanup-image /restorehealth then retry sfc','Reinstall Windows','Boot to Safe Mode and retry sfc'],ans:1,exp:'When SFC cannot fix files, the Windows component store (what SFC uses as its repair source) is itself corrupt. Run DISM /restorehealth first to repair the component store from Windows Update, then re-run sfc /scannow. Always DISM before SFC when SFC fails.'},
  {d:'d2',q:'A user reports their browser redirects to an unfamiliar search engine after every restart, even after manually changing it back. What malware type is MOST likely?',opts:['Ransomware','Rootkit','Browser hijacker (adware/spyware)','Worm'],ans:2,exp:'Browser hijackers modify browser settings including search engine, homepage, and new tab page. They persist through registry Run keys, browser extensions, or DNS settings. Ransomware encrypts files. Rootkits hide at OS level. Worms spread across networks.'},
  {d:'d1',q:'A technician needs to convert a Windows 10 system disk from MBR to GPT to support Windows 11. Which command does this without data loss?',opts:['diskpart then convert gpt','mbr2gpt /convert /allowFullOS','format /fs:gpt','bootrec /rebuildbcd'],ans:1,exp:'mbr2gpt /convert /allowFullOS converts a system disk from MBR to GPT without data loss and while Windows is running. diskpart "convert gpt" DESTROYS all data on the disk. This tool is specifically designed for in-place conversion for Windows 11 compatibility.'},
  {d:'d4',q:'A company uses incremental backups daily with a full backup on Sunday. A failure occurs Wednesday afternoon. Which backup sets are needed to fully restore?',opts:['Sunday full only','Sunday full + Monday + Tuesday + Wednesday incrementals','Sunday full + Wednesday differential only','Wednesday incremental only'],ans:1,exp:'Incremental backups capture changes since the LAST backup of ANY type. To restore Wednesday: Sunday full + Monday incremental + Tuesday incremental + Wednesday incremental. This is why incremental restore is slower than differential (which only needs Sunday full + latest differential).'},
  {d:'d2',q:'Which principle states that users should receive only the minimum permissions needed to perform their job?',opts:['Separation of duties','Least privilege','Zero trust','Need-to-know'],ans:1,exp:'Least privilege (also called Principle of Least Authority) means giving users only what they need for their specific job - nothing more. Reduces attack surface and limits blast radius of compromised accounts. Separation of duties means no single person can complete a sensitive transaction alone. Need-to-know is about information access specifically.'},
  {d:'d3',q:'After installing a new graphics driver a workstation crashes with a BSOD on every boot. The system cannot complete startup. What is the BEST first recovery option?',opts:['Reinstall Windows','Run bootrec /rebuildbcd','Boot to Safe Mode and roll back the driver','Run sfc /scannow from WinRE'],ans:2,exp:'Safe Mode loads minimal drivers, so the problematic graphics driver will NOT load. From Safe Mode: Device Manager > Display Adapters > right-click > Properties > Driver tab > Roll Back Driver. This is the least disruptive fix that directly addresses the root cause.'},
  {d:'d4',q:'A technician makes an emergency firewall rule change to stop an active attack. Which change management type applies and what must happen NEXT?',opts:['Standard change - document within 30 days','Emergency change - implement immediately then document and get retroactive approval ASAP','Normal change - submit to CAB before implementation','Emergency changes need no documentation'],ans:1,exp:'Emergency changes bypass normal CAB approval to address critical situations. However, they MUST be documented and retroactively approved as quickly as possible after the emergency is resolved. Skipping documentation is a compliance violation and creates liability.'},
  {d:'d2',q:'An attacker sets up a Wi-Fi access point with the same SSID as a coffee shop network and a stronger signal. Users auto-connect and the attacker captures their unencrypted traffic. What attack is this?',opts:['WPS brute force','Evil twin attack','Deauthentication flood','KRACK attack'],ans:1,exp:'An evil twin is a rogue AP mimicking a legitimate network. Users connect unknowingly, allowing traffic interception. Prevention: use HTTPS everywhere, VPN, verify SSL certificates, disable auto-connect to open Wi-Fi. WPS brute force targets the router PIN. KRACK targets WPA2 handshake.'},
  {d:'d1',q:'A user cannot access a shared folder they previously had access to. Their account shows correct group membership. NTFS allows Full Control. Share permission is set to Read. What is their effective permission over the network?',opts:['Full Control','Modify','Read','No Access'],ans:2,exp:'When NTFS and Share permissions both apply (network access), the most restrictive combination wins. NTFS=Full Control, Share=Read -> effective permission is Read. NTFS applies locally AND over network; Share applies ONLY over network. Explicit Deny always overrides Allow regardless.'},
  {d:'d3',q:"A user's Windows PC shows CPU at 100% with svchost.exe using 80%. What should the technician do FIRST?",opts:['End svchost.exe immediately','Use tasklist /svc to identify which service runs under that svchost','Run sfc /scannow','Reinstall Windows'],ans:1,exp:'svchost.exe is a legitimate Windows host process for multiple services. Multiple instances are normal. Use tasklist /svc or right-click in Task Manager > "Go to service(s)" to identify which service is consuming CPU. Could be Windows Update, AV scan, or malware. Never kill svchost blindly - it can crash the system.'},
  {d:'d2',q:'A laptop containing customer data is lost at an airport. BitLocker was not enabled. The drive is removed and connected to another PC. What happens?',opts:['NTFS permissions prevent access','Windows Hello blocks access','All data is immediately readable','TPM blocks access without PIN'],ans:2,exp:'Without full-disk encryption (BitLocker), any data on the drive is readable when the drive is connected to another machine. NTFS permissions and Windows Hello only work when the original OS is running. This is precisely why BitLocker exists - it makes the data unreadable without the recovery key/TPM even if the drive is removed.'},
  {d:'d4',q:'During incident response, a technician discovers ransomware actively encrypting files. What is the FIRST action?',opts:['Run anti-malware to eradicate','Document all symptoms first','Contain - immediately isolate from network','Disable System Restore'],ans:2,exp:'Contain is the immediate priority - disconnect from network to stop spread to other machines and stop C&C communication. Do NOT power off (RAM contains forensic evidence). Do NOT attempt eradication first. Incident response order: Identify > CONTAIN > Eradicate > Recover > Document.'},
  {d:'d3',q:'A technician must remove malware from a PC. After identifying and quarantining the system, what is the NEXT step per CompTIA procedure?',opts:['Boot to Safe Mode immediately','Run antivirus scans','Disable System Restore','Educate the user'],ans:2,exp:'CompTIA malware removal order: 1-Identify/quarantine, 2-Disable System Restore, 3-Boot to Safe Mode or bootable AV, 4-Run scans, 5-Remove malware, 6-Run updates, 7-Re-enable System Restore, 8-Create clean restore point, 9-Educate user, 10-Document. Disabling System Restore comes before scanning to prevent malware reinstalling itself via restore points.'},
  {d:'d4',q:"A company's RPO is 4 hours. What does this mean for backup scheduling?",opts:['Systems must be restored within 4 hours of failure','Backups must run at least every 4 hours','4 hours of data may be permanently lost before backups fail','Backup media must be stored 4 hours offsite'],ans:1,exp:'RPO (Recovery Point Objective) is the maximum acceptable data loss measured in time. An RPO of 4 hours means backups must run at least every 4 hours, because if a failure occurs, you can only afford to lose at most 4 hours of data. RTO is about recovery TIME (how long systems can be down), not data loss.'},
  {d:'d2',q:"A company deploys MDM to manage employee smartphones. An employee resigns and refuses to return their device. What MDM action should be taken?",opts:['Request the device be returned physically','Disable the MDM agent only','Issue a remote wipe to erase all corporate data',"Change the employee's email password"],ans:2,exp:'Remote wipe via MDM is the correct action to erase corporate data from a lost or uncooperative device. On a BYOD device, many MDM solutions support selective wipe (corporate data only) vs full wipe (entire device). This is a key MDM capability. Simply disabling the agent or changing passwords does not remove existing data on the device.'},
  {d:'d3',q:'A user reports that after a Windows Update, their PC takes 45 minutes to boot. Which tool shows a timeline of application crashes and system events that changed after the update?',opts:['Task Manager','Reliability Monitor','Device Manager','System Configuration (msconfig)'],ans:1,exp:'Reliability Monitor (perfmon /rel or search "View reliability history") shows a timeline graph of system stability with crash events, application failures, and Windows Updates marked on the same timeline. This makes it easy to correlate problems with specific update installations. Task Manager shows current performance, not history.'},
  {d:'d2',q:'A technician receives a call from someone claiming to be from "Microsoft Support" saying the user\'s PC is sending error reports and they need remote access to fix it. What type of attack is this?',opts:['Phishing','Vishing','Impersonation/tech support scam','Tailgating'],ans:2,exp:'This is a tech support scam using impersonation. The attacker claims to be legitimate support to gain remote access. Microsoft does NOT proactively call users about computer errors. The correct action: hang up, do not grant access, report to IT security. Vishing is also correct but impersonation is the more specific descriptor here.'},
  {d:'d1',q:'A macOS user cannot open an app after downloading it from the internet. The error says the app cannot be opened because it is from an unidentified developer. What setting controls this?',opts:['FileVault encryption settings','Firewall app permissions','Gatekeeper settings in Security and Privacy','Terminal chmod permissions'],ans:2,exp:'Gatekeeper in macOS Security and Privacy preferences controls which apps can run based on their source: App Store only, App Store and identified developers, or anywhere. Apps downloaded from the internet must be code-signed by an identified Apple developer. Right-click > Open > Open anyway can bypass Gatekeeper for a specific app.'},
  {d:'d4',q:'A technician is disposing of old laser toner cartridges. What is the correct disposal method?',opts:['Throw in regular trash','Pour remaining toner down the drain','Return to manufacturer recycling program or drop at office supply store','Incinerate in a facility incinerator'],ans:2,exp:'Toner cartridges contain chemical compounds that are harmful to the environment. Manufacturer recycling programs (HP, Brother, Canon, etc.) or office supply store drop-off (Staples, Office Depot) are the correct disposal methods. NEVER inhale loose toner particles. NEVER pour chemicals down a drain. This is an OSHA and EPA compliance requirement.'},
  {d:'d3',q:"A user's Android phone shows \"insufficient storage\" but the storage settings show 20GB free. Apps are failing to install. What is the MOST likely cause?",opts:['The OS is corrupt and needs factory reset','The SD card is failing','Cached app data is filling internal storage despite showing free space','The Google Play Store account is suspended'],ans:2,exp:'On Android, app cache can accumulate significantly and cause installation failures even when storage shows as available - this is because the system partition and app data partition may be full while internal storage appears free. Solution: Settings > Apps > select individual apps > Clear Cache, or Settings > Storage > Cached Data > Clear cached data.'},
  {d:'d2',q:'Which type of malware specifically replicates across a network to other machines without requiring any user interaction?',opts:['Virus','Trojan','Worm','Ransomware'],ans:2,exp:'A worm self-replicates across networks exploiting vulnerabilities, with NO user interaction required. A virus requires a user to execute an infected file. A Trojan disguises itself as legitimate software but does not self-replicate. Ransomware encrypts data but is a payload, not a propagation mechanism. WannaCry was a famous worm that spread via EternalBlue (SMB vulnerability).'},
  {d:'d4',q:'A technician documents a network change but forgets to update the network diagram. What type of documentation was missed?',opts:['SOP (Standard Operating Procedure)','Asset inventory','Network diagram (logical/physical)','Incident report'],ans:2,exp:'Network diagrams (both logical showing IP addressing and topology, and physical showing cable runs and rack layouts) must be updated whenever network changes are made. Outdated diagrams are actively harmful - they mislead future troubleshooting. This is a core operational procedures requirement in 220-1202.'},
  {d:'d1',q:'A Windows 11 PC fails to boot after enabling Secure Boot in UEFI. The disk is MBR. What is the root cause?',opts:['Secure Boot requires a TPM chip','Secure Boot requires GPT partition scheme','Secure Boot requires 64-bit Windows','Secure Boot requires a domain account'],ans:1,exp:'Secure Boot requires GPT partition scheme and UEFI firmware. MBR is a legacy format associated with BIOS/Legacy boot mode. When Secure Boot is enabled with an MBR disk, the system cannot boot. Fix: convert the disk from MBR to GPT using mbr2gpt /convert /allowFullOS before enabling Secure Boot.'},
];

const REF={
  d1:[
    {title:'Windows Editions',rows:[
      ['Home','No BitLocker, no domain, no gpedit, no RDP host, no Hyper-V'],
      ['Pro','+ BitLocker, domain join, gpedit.msc, RDP host, Hyper-V'],
      ['Pro for Workstations','+ ReFS, persistent memory, 4 CPUs, 6TB RAM'],
      ['Enterprise','+ AppLocker, DirectAccess, volume licensing, advanced security'],
      ['Win11 requirements','UEFI + TPM 2.0 + 64-bit CPU + 4GB RAM + 64GB storage + Secure Boot'],
    ]},
    {title:'Filesystem Types',rows:[
      ['NTFS','Windows default, permissions, journaling, EFS encryption, large files'],
      ['FAT32','Cross-platform, max 4GB per file, no permissions'],
      ['exFAT','Flash drives, large files, cross-platform, no journaling'],
      ['ReFS','Resilient FS, data integrity, Pro for Workstations only'],
      ['ext3/ext4','Linux native, ext4 is default on most distros'],
      ['APFS','macOS/iOS, SSD-optimized, snapshots, encryption built-in'],
    ]},
    {title:'Key Admin Tools (Run Commands)',rows:[
      ['taskmgr','Task Manager: processes, performance, startup, users'],
      ['eventvwr.msc','Event Viewer: Application, Security, System, Setup logs'],
      ['diskmgmt.msc','Disk Management: partition, format, assign letters'],
      ['devmgmt.msc','Device Manager: drivers, hardware status, update drivers'],
      ['services.msc','Services: start/stop/configure all Windows services'],
      ['msconfig','System Configuration: boot, startup, services, safe mode'],
      ['regedit','Registry Editor: 5 hives HKLM HKCU HKCR HKU HKCC'],
      ['secpol.msc','Local Security Policy: password, lockout, audit policies'],
      ['gpedit.msc','Local Group Policy (Pro+ only)'],
      ['lusrmgr.msc','Local Users and Groups management'],
      ['compmgmt.msc','Computer Management: all tools in one console'],
    ]},
    {title:'Event Viewer Key IDs',rows:[
      ['4624','Successful login'],
      ['4625','Failed login - watch for brute force patterns'],
      ['4634','User logoff'],
      ['4648','Login with explicit credentials (runas)'],
      ['4720','User account created'],
      ['4740','Account locked out'],
      ['7045','New service installed - possible malware persistence'],
      ['41','Kernel power event - unexpected shutdown/BSOD'],
      ['6008','Unexpected shutdown logged on next boot'],
    ]},
  ],
  d2:[
    {title:'Malware Types',rows:[
      ['Virus','Attaches to files, needs USER EXECUTION to spread'],
      ['Worm','Self-replicates via network, NO user action needed'],
      ['Trojan','Disguised as legit software, creates backdoors'],
      ['Ransomware','Encrypts files, demands payment (e.g. WannaCry, CryptoLocker)'],
      ['Rootkit','Hides in OS kernel, evades AV, very hard to detect/remove'],
      ['Spyware/Keylogger','Silently steals data, records every keystroke'],
      ['Adware','Unwanted ads, often bundled with free software'],
      ['Fileless','Lives in RAM/registry only, no disk footprint, evades file AV'],
      ['Botnet','Network of infected machines controlled via C&C server'],
      ['Cryptojacker','Uses victim CPU to mine cryptocurrency without consent'],
    ]},
    {title:'Wireless Security',rows:[
      ['WEP','24-bit IV + RC4, BROKEN, crackable in minutes, never use'],
      ['WPA-TKIP','Improved IV, still RC4, DEPRECATED, not acceptable'],
      ['WPA2-AES/CCMP','Current standard, AES-128, KRACK vuln exists (patch it)'],
      ['WPA3-SAE','Latest, SAE replaces PSK, no offline dictionary attacks, forward secrecy'],
      ['WPS PIN','Brute-forceable design flaw, DISABLE WPS in router settings always'],
    ]},
    {title:'Ports Reference',rows:[
      ['20/21','FTP (data/control) - unencrypted, use SFTP instead'],
      ['22','SSH - encrypted shell, SFTP, SCP'],
      ['23','Telnet - UNENCRYPTED - never use in production'],
      ['25','SMTP - send email between servers'],
      ['53','DNS - UDP for queries, TCP for zone transfers'],
      ['67/68','DHCP server/client'],
      ['80','HTTP - unencrypted web'],
      ['88','Kerberos - AD ticket-based authentication'],
      ['110','POP3 - receive email, downloads and deletes from server'],
      ['143','IMAP - receive email, keeps on server, multi-device sync'],
      ['389','LDAP - directory services, AD queries (unencrypted)'],
      ['443','HTTPS - encrypted web via TLS'],
      ['445','SMB - Windows file sharing, direct host-to-host'],
      ['636','LDAPS - LDAP over TLS (encrypted)'],
      ['1812/1813','RADIUS - authentication for Wi-Fi/VPN'],
      ['3389','RDP - Windows remote desktop'],
      ['5900','VNC - remote screen sharing (NOT encrypted by default)'],
    ]},
    {title:'Encryption Reference',rows:[
      ['AES','Symmetric, 128/256-bit, industry standard, BitLocker, WPA2'],
      ['RSA','Asymmetric, 2048+ bit keys, TLS, certificates, signing'],
      ['DES/3DES','Symmetric, legacy, DES 56-bit broken, 3DES deprecated'],
      ['SHA-256','Hashing ONLY, cannot be reversed, file integrity'],
      ['MD5','Hashing, weak for security, checksums only'],
      ['ECC','Asymmetric, smaller keys than RSA, same security, mobile TLS'],
      ['BitLocker','Windows FDE, requires TPM 1.2+, Pro/Enterprise/Education only'],
      ['EFS','File-level encryption, NTFS only, tied to user account'],
    ]},
  ],
  d3:[
    {title:'Malware Removal - 10 Official Steps',rows:[
      ['1','Investigate and verify malware symptoms'],
      ['2','Quarantine - disconnect from network (do NOT power off)'],
      ['3','Disable System Restore'],
      ['4','Boot to Safe Mode or bootable AV disk'],
      ['5','Run anti-malware scans (multiple tools)'],
      ['6','Remove all identified malware'],
      ['7','Run OS/app updates, schedule regular scans'],
      ['8','Re-enable System Restore, create clean restore point'],
      ['9','Educate the end user'],
      ['10','Document everything - incident report, lessons learned'],
    ]},
    {title:'Windows Recovery Tools',rows:[
      ['sfc /scannow','Scan and repair corrupt system files (run as Admin)'],
      ['dism /restorehealth','Repair Windows image via Windows Update - run BEFORE sfc if image corrupt'],
      ['chkdsk /f /r','Fix filesystem errors (/f) and scan bad sectors (/r)'],
      ['bootrec /fixmbr','Rewrite Master Boot Record'],
      ['bootrec /fixboot','Rewrite active partition boot sector'],
      ['bootrec /rebuildbcd','Rebuild Boot Configuration Data - fixes missing OS in boot menu'],
      ['System Restore','Roll back registry, drivers, system files - no personal file loss'],
      ['Startup Repair','WinRE automated fix for common boot issues'],
      ['Reset this PC','Keep files or remove everything reinstall - in WinRE or Settings'],
    ]},
    {title:'BSOD Stop Codes',rows:[
      ['0x0000007B','INACCESSIBLE_BOOT_DEVICE - controller driver or wrong boot disk'],
      ['0x00000024','NTFS_FILE_SYSTEM - NTFS corruption, run chkdsk'],
      ['0x0000007E','SYSTEM_THREAD_EXCEPTION - driver error'],
      ['0xC000021A','Windows logon failure, corrupt SAM or SYSTEM hive'],
      ['0x00000050','PAGE_FAULT_IN_NONPAGED_AREA - bad RAM or driver'],
    ]},
    {title:'Hypervisors',rows:[
      ['Type 1 (bare-metal)','Runs on hardware directly: VMware ESXi, Hyper-V, Xen'],
      ['Type 2 (hosted)','Runs on OS: VirtualBox, VMware Workstation, Parallels'],
      ['VM snapshot','Point-in-time capture, instant rollback, use before changes'],
      ['VM escape','Malware breaks out of VM to host - critical security risk'],
    ]},
  ],
  d4:[
    {title:'Backup Types',rows:[
      ['Full','All data, slowest backup, fastest restore, most storage'],
      ['Incremental','Changes since last backup (any). Fastest backup, slowest restore.'],
      ['Differential','Changes since last full. Faster restore than incremental.'],
      ['Snapshot','Point-in-time, used in virtualization'],
      ['3-2-1 Rule','3 copies, 2 media types, 1 offsite or cloud'],
      ['RTO','Max acceptable downtime before restore must complete'],
      ['RPO','Max acceptable data loss = how often to back up'],
      ['MTTR','Mean Time To Repair - lower is better'],
      ['MTBF','Mean Time Between Failures - higher is more reliable'],
    ]},
    {title:'Change Management Steps',rows:[
      ['1 Request','Scope, risk, rollback plan, business justification'],
      ['2 Review','CAB evaluates risk and impact'],
      ['3 Approve','Authorized sign-off'],
      ['4 Test','Implement in staging/dev first'],
      ['5 Implement','Deploy in maintenance window with rollback plan ready'],
      ['6 Verify','Confirm success, test functionality'],
      ['7 Document','Record results, config changes, lessons learned'],
      ['Standard','Pre-approved, routine, low risk'],
      ['Normal','Requires CAB approval and planning'],
      ['Emergency','Implement immediately, retroactive approval ASAP'],
    ]},
    {title:'Physical Security Controls',rows:[
      ['Badge/key card','Controlled entry, full audit trail'],
      ['Man-trap','Two-door airlock, prevents tailgating'],
      ['CCTV','Deterrent and evidence'],
      ['Cable lock','Kensington lock for laptops'],
      ['Asset tags','Barcode/RFID hardware tracking'],
      ['Clean desk policy','Sensitive info locked away when not in use'],
      ['Privacy screen','Prevents shoulder surfing'],
    ]},
    {title:'Safety and Disposal',rows:[
      ['ESD wrist strap','Required when handling PCBs, RAM, CPUs'],
      ['Anti-static bag','Store/ship sensitive components'],
      ['LOTO','Lockout/tagout before working on powered equipment'],
      ['Class C fire','Electrical: CO2, dry chemical, or clean agent ONLY - never water'],
      ['CRT monitors','Contain lead, certified e-waste recycler required'],
      ['Batteries (all types)','NEVER landfill, recycling centres only'],
      ['Toner cartridges','Manufacturer recycling programs, never inhale toner'],
      ['SDS (MSDS)','Safety Data Sheet, OSHA required for any chemical on-site'],
      ['Degaussing','Erases HDDs and tapes - DOES NOT work on SSDs'],
      ['SSD destruction','ATA Secure Erase, manufacturer tool, or physical shredding'],
    ]},
  ],
};

const CLI_DATA=[
  // NAVIGATION
  {s:'Navigation - Objective 1.2',cat:'nav',sh:'cmd',cmd:'cd',syn:'cd C:\\Users\\Admin',w:'Change to specified directory',n:'cd .. = up one level, cd \\ = root drive',nt:'tip'},
  {s:'',cat:'nav',sh:'cmd',cmd:'cd /d',syn:'cd /d D:\\Folder',w:'Change directory AND switch drive in one command',n:'Without /d you cannot cross drives with cd',nt:'tip'},
  {s:'',cat:'nav',sh:'cmd',cmd:'dir',syn:'dir',w:'List files and folders in current directory',n:'',nt:''},
  {s:'',cat:'nav',sh:'cmd',cmd:'dir /a',syn:'dir /a',w:'Show ALL files including hidden and system files',n:'',nt:''},
  {s:'',cat:'nav',sh:'cmd',cmd:'dir /s',syn:'dir /s *.log',w:'Recursive search from current folder down',n:'',nt:''},
  {s:'',cat:'nav',sh:'cmd',cmd:'md / mkdir',syn:'md NewFolder',w:'Create a new directory',n:'md and mkdir are identical commands',nt:''},
  {s:'',cat:'nav',sh:'cmd',cmd:'rmdir / rd',syn:'rmdir /s /q OldFolder',w:'Remove directory - /s removes contents, /q no prompt',n:'Cannot delete non-empty folder without /s',nt:'warn'},
  {s:'',cat:'nav',sh:'cmd',cmd:'D: E: etc',syn:'D:',w:'Switch to a different drive',n:'Then use cd to navigate within it',nt:''},
  // NETWORKING
  {s:'Networking - Objective 1.2',cat:'net',sh:'cmd',cmd:'ipconfig',syn:'ipconfig',w:'Show IP, subnet mask, default gateway for all adapters',n:'',nt:''},
  {s:'',cat:'net',sh:'cmd',cmd:'ipconfig /all',syn:'ipconfig /all',w:'Full detail: MAC, DHCP server, DNS servers, lease info',n:'',nt:''},
  {s:'',cat:'net',sh:'cmd',cmd:'ipconfig /release',syn:'ipconfig /release',w:'Drop current DHCP lease',n:'169.254.x.x = APIPA = DHCP server unreachable',nt:'tip'},
  {s:'',cat:'net',sh:'cmd',cmd:'ipconfig /renew',syn:'ipconfig /renew',w:'Request new IP from DHCP server',n:'',nt:''},
  {s:'',cat:'net',sh:'cmd',cmd:'ipconfig /flushdns',syn:'ipconfig /flushdns',w:'Clear local DNS resolver cache - fixes stale DNS',n:'',nt:'tip'},
  {s:'',cat:'net',sh:'cmd',cmd:'ping',syn:'ping 8.8.8.8',w:'Send ICMP echo - test reachability and measure RTT',n:'Order: ping 127.0.0.1 > gateway > 8.8.8.8 > domain name',nt:'tip'},
  {s:'',cat:'net',sh:'cmd',cmd:'ping -t',syn:'ping -t 8.8.8.8',w:'Continuous ping until Ctrl+C - spot intermittent loss',n:'',nt:''},
  {s:'',cat:'net',sh:'cmd',cmd:'ping -n',syn:'ping -n 10 192.168.1.1',w:'Send exactly N pings',n:'',nt:''},
  {s:'',cat:'net',sh:'cmd',cmd:'hostname',syn:'hostname',w:'Display the local computer name',n:'',nt:''},
  {s:'',cat:'net',sh:'cmd',cmd:'tracert',syn:'tracert 8.8.8.8',w:'Show every hop to destination with latency',n:'Use -d to skip DNS lookups and speed up output',nt:'tip'},
  {s:'',cat:'net',sh:'cmd',cmd:'netstat -a',syn:'netstat -a',w:'All active connections and listening ports',n:'',nt:''},
  {s:'',cat:'net',sh:'cmd',cmd:'netstat -n',syn:'netstat -n',w:'Active connections with numerical IPs, no DNS lookup',n:'',nt:''},
  {s:'',cat:'net',sh:'cmd',cmd:'netstat -b',syn:'netstat -b',w:'Show which executable owns each connection (Admin)',n:'Unexpected LISTENING ports = possible malware',nt:'warn'},
  {s:'',cat:'net',sh:'cmd',cmd:'nslookup',syn:'nslookup google.com',w:'Resolve domain to IP via default DNS server',n:'',nt:''},
  {s:'',cat:'net',sh:'cmd',cmd:'nslookup (server)',syn:'nslookup google.com 8.8.8.8',w:'Query a specific DNS server directly',n:'If this works but ping by name fails = OS-level DNS issue',nt:'tip'},
  {s:'',cat:'net',sh:'cmd',cmd:'net use',syn:'net use Z: \\\\server\\share',w:'Map network share to drive letter Z:',n:'',nt:''},
  {s:'',cat:'net',sh:'cmd',cmd:'net use /user',syn:'net use Z: \\\\server\\share /user:domain\\user pass',w:'Map drive with specific credentials',n:'',nt:''},
  {s:'',cat:'net',sh:'cmd',cmd:'net use /delete',syn:'net use Z: /delete',w:'Disconnect mapped drive. * disconnects all.',n:'',nt:''},
  {s:'',cat:'net',sh:'cmd',cmd:'pathping',syn:'pathping 8.8.8.8',w:'Combines tracert + ping - shows latency AND packet loss per hop',n:'Phase 1: route map. Phase 2: loss stats. Takes ~5 mins.',nt:'tip'},
  // DISK
  {s:'Disk and System - Objective 1.2',cat:'disk',sh:'cmd',cmd:'chkdsk',syn:'chkdsk C:',w:'Check disk for filesystem errors, read-only report',n:'',nt:''},
  {s:'',cat:'disk',sh:'cmd',cmd:'chkdsk /f',syn:'chkdsk C: /f',w:'Fix filesystem errors, schedules reboot if drive in use',n:'',nt:''},
  {s:'',cat:'disk',sh:'cmd',cmd:'chkdsk /r',syn:'chkdsk C: /r',w:'Scan bad sectors + recover readable data (implies /f)',n:'Slow on large drives, run overnight',nt:'tip'},
  {s:'',cat:'disk',sh:'cmd',cmd:'format',syn:'format D: /fs:NTFS /q',w:'Quick-format volume as NTFS - destroys all data on volume',n:'Cannot format active system drive (C:)',nt:'warn'},
  {s:'',cat:'disk',sh:'cmd',cmd:'diskpart',syn:'diskpart',w:'Launch interactive disk partitioning shell',n:'Type help inside for all subcommands',nt:'tip'},
  {s:'',cat:'disk',sh:'cmd',cmd:'list disk',syn:'list disk',w:'(diskpart) Show all physical disks',n:'',nt:''},
  {s:'',cat:'disk',sh:'cmd',cmd:'select disk',syn:'select disk 0',w:'(diskpart) Target disk 0 for all following commands',n:'',nt:''},
  {s:'',cat:'disk',sh:'cmd',cmd:'clean',syn:'clean',w:'(diskpart) WIPE selected disk - removes ALL partitions and data',n:'IRREVERSIBLE - verify correct disk selected first',nt:'warn'},
  {s:'',cat:'disk',sh:'cmd',cmd:'create partition',syn:'create partition primary',w:'(diskpart) Create primary partition from available space',n:'',nt:''},
  {s:'',cat:'disk',sh:'cmd',cmd:'assign letter',syn:'assign letter=E',w:'(diskpart) Assign drive letter E to selected partition',n:'',nt:''},
  {s:'',cat:'disk',sh:'cmd',cmd:'active',syn:'active',w:'(diskpart) Mark partition as bootable, MBR drives only',n:'',nt:''},
  {s:'',cat:'disk',sh:'cmd',cmd:'list volume',syn:'list volume',w:'(diskpart) Show all volumes across all disks',n:'',nt:''},
  {s:'',cat:'disk',sh:'cmd',cmd:'sfc /scannow',syn:'sfc /scannow',w:'Scan and repair corrupt Windows system files',n:'Run as Admin. Log: C:\\Windows\\Logs\\CBS\\CBS.log',nt:'tip'},
  {s:'',cat:'disk',sh:'cmd',cmd:'dism /checkhealth',syn:'dism /online /cleanup-image /checkhealth',w:'Quick check if Windows image is flagged corrupt',n:'',nt:''},
  {s:'',cat:'disk',sh:'cmd',cmd:'dism /restorehealth',syn:'dism /online /cleanup-image /restorehealth',w:'Repair Windows image via Windows Update',n:'Run DISM BEFORE sfc when sfc cannot fix files',nt:'tip'},
  {s:'',cat:'disk',sh:'cmd',cmd:'copy',syn:'copy C:\\file.txt D:\\backup\\',w:'Copy one or more files to destination',n:'',nt:''},
  {s:'',cat:'disk',sh:'cmd',cmd:'xcopy',syn:'xcopy C:\\Src D:\\Dest /s /e /h',w:'Copy with subdirs /s, empty dirs /e, hidden files /h',n:'',nt:''},
  {s:'',cat:'disk',sh:'cmd',cmd:'robocopy',syn:'robocopy C:\\Src D:\\Dest /e',w:'Robust copy, retries failures, copies all subdirs including empty',n:'Preferred over xcopy for large migrations',nt:'tip'},
  // SYSTEM
  {s:'',cat:'sys',sh:'cmd',cmd:'shutdown /s',syn:'shutdown /s /t 0',w:'Immediate shutdown',n:'',nt:''},
  {s:'',cat:'sys',sh:'cmd',cmd:'shutdown /r',syn:'shutdown /r /t 0',w:'Immediate restart',n:'',nt:''},
  {s:'',cat:'sys',sh:'cmd',cmd:'shutdown /a',syn:'shutdown /a',w:'Abort pending shutdown before timer expires',n:'',nt:''},
  {s:'',cat:'sys',sh:'cmd',cmd:'gpupdate',syn:'gpupdate /force',w:'Force reapply all Group Policy settings immediately',n:'Domain-joined machines only',nt:'tip'},
  {s:'',cat:'sys',sh:'cmd',cmd:'gpresult',syn:'gpresult /r',w:'Show resultant Group Policy for current user and computer',n:'',nt:''},
  {s:'',cat:'sys',sh:'cmd',cmd:'taskkill /im',syn:'taskkill /im notepad.exe /f',w:'Force-kill a process by image name',n:'',nt:''},
  {s:'',cat:'sys',sh:'cmd',cmd:'taskkill /pid',syn:'taskkill /pid 1234 /f',w:'Force-kill process by its PID number',n:'Find PID in Task Manager > Details tab',nt:'tip'},
  {s:'',cat:'sys',sh:'cmd',cmd:'winver',syn:'winver',w:'Shows Windows version and build number',n:'Confirms exact OS version and patch level',nt:'tip'},
  {s:'',cat:'sys',sh:'cmd',cmd:'[cmd] /?',syn:'ipconfig /?',w:'Built-in help for any command - all flags and syntax',n:'Works with every CMD command',nt:'tip'},
  {s:'',cat:'sys',sh:'cmd',cmd:'net user',syn:'net user',w:'List all local user accounts',n:'',nt:''},
  {s:'',cat:'sys',sh:'cmd',cmd:'net user /add',syn:'net user username P@ss /add',w:'Create new local user account',n:'',nt:''},
  {s:'',cat:'sys',sh:'cmd',cmd:'net user /delete',syn:'net user username /delete',w:'Delete a local user account',n:'',nt:''},
  {s:'',cat:'sys',sh:'cmd',cmd:'net user /active',syn:'net user username /active:no',w:'Disable user account without deleting it',n:'',nt:''},
  // LINUX
  {s:'Linux - Objective 1.11',cat:'linux',sh:'bash',cmd:'ls',syn:'ls -la',w:'List ALL files including hidden, with permissions and sizes',n:'Hidden files start with a dot (e.g. .bashrc)',nt:'tip'},
  {s:'',cat:'linux',sh:'bash',cmd:'pwd',syn:'pwd',w:'Print current working directory full path',n:'',nt:''},
  {s:'',cat:'linux',sh:'bash',cmd:'mv',syn:'mv file.txt /home/user/',w:'Move file. Also used to rename: mv old.txt new.txt',n:'',nt:''},
  {s:'',cat:'linux',sh:'bash',cmd:'cp',syn:'cp -r /folder /backup/',w:'Copy file or directory (-r for recursive)',n:'',nt:''},
  {s:'',cat:'linux',sh:'bash',cmd:'rm',syn:'rm file.txt',w:'Delete file permanently, NO recycle bin',n:'rm -rf removes directories forcefully and recursively',nt:'warn'},
  {s:'',cat:'linux',sh:'bash',cmd:'chmod',syn:'chmod 755 script.sh',w:'Set permissions: 7=rwx 6=rw- 5=r-x 4=r-- for owner/group/others',n:'4=read 2=write 1=execute, add values per position',nt:'tip'},
  {s:'',cat:'linux',sh:'bash',cmd:'chown',syn:'chown user:group file.txt',w:'Change file owner and group',n:'chown -R for recursive directory change',nt:''},
  {s:'',cat:'linux',sh:'bash',cmd:'su / sudo',syn:'sudo command',w:'su = switch user, sudo = run single command as root',n:'sudo is preferred - logs who ran what command',nt:'tip'},
  {s:'',cat:'linux',sh:'bash',cmd:'apt-get',syn:'sudo apt-get install package',w:'Install package on Debian/Ubuntu',n:'apt-get update refreshes package list first',nt:'tip'},
  {s:'',cat:'linux',sh:'bash',cmd:'yum',syn:'sudo yum install package',w:'Install package on RHEL/CentOS/Fedora',n:'yum update upgrades all installed packages',nt:'tip'},
  {s:'',cat:'linux',sh:'bash',cmd:'ip addr',syn:'ip addr show',w:'Show all network interfaces and IP addresses (modern)',n:'ip route show = display routing table',nt:'tip'},
  {s:'',cat:'linux',sh:'bash',cmd:'df',syn:'df -h',w:'Disk filesystem usage, all mounts, human-readable',n:'',nt:''},
  {s:'',cat:'linux',sh:'bash',cmd:'grep',syn:'grep -r "password" /etc/',w:'Search file contents for pattern, -r = recursive',n:'-i for case-insensitive search',nt:'tip'},
  {s:'',cat:'linux',sh:'bash',cmd:'ps',syn:'ps aux',w:'List all running processes with PID, CPU, memory, command',n:'ps aux | grep name = find specific process',nt:'tip'},
  {s:'',cat:'linux',sh:'bash',cmd:'man',syn:'man chmod',w:'Manual page for any command, q to quit',n:'Most detailed reference available for any command',nt:'tip'},
  {s:'',cat:'linux',sh:'bash',cmd:'top',syn:'top',w:'Real-time interactive process and resource viewer',n:'q to quit, k then PID to kill a process',nt:''},
  {s:'',cat:'linux',sh:'bash',cmd:'find',syn:'find / -name "*.conf" 2>/dev/null',w:'Search filesystem for files matching pattern',n:'2>/dev/null suppresses permission-denied errors',nt:'tip'},
  {s:'',cat:'linux',sh:'bash',cmd:'dig',syn:'dig google.com',w:'DNS lookup with detailed output, better than nslookup',n:'dig +short google.com = just the IP address',nt:'tip'},
  {s:'',cat:'linux',sh:'bash',cmd:'cat',syn:'cat /etc/hosts',w:'Display full file contents',n:'',nt:''},
  {s:'',cat:'linux',sh:'bash',cmd:'nano',syn:'nano /etc/hosts',w:'Simple terminal text editor, beginner-friendly',n:'Ctrl+O = save, Ctrl+X = exit',nt:'tip'},
];

const MALWARE=[
  {n:1,c:'#ff5c5c',bg:'#220d0d',t:'Investigate and Verify Malware Symptoms',d:'Confirm you are dealing with actual malware before acting. Gather info: When did it start? What changed? Look for: unexpected pop-ups, slow performance, browser changes, AV disabled, unknown processes, unusual network traffic, encrypted files, new accounts.',cmds:['tasklist','netstat -an','eventvwr.msc (Application and Security logs)'],tip:'Exam tip: FIRST always points here. Never skip to scanning. Identify before acting.'},
  {n:2,c:'#ff5c5c',bg:'#220d0d',t:'Quarantine the Infected System',d:'Immediately disconnect from the network to stop lateral spread, C&C communication, and data exfiltration. Methods: unplug cable, disable Wi-Fi adapter, MDM/EDR network isolation. Do NOT power off - RAM contains forensic evidence.',cmds:['Physically unplug network cable','OR: disable adapter in Network Connections / Device Manager'],tip:'Exam tip: Quarantine = network isolation, NOT shutdown. RAM evidence preserved by keeping power on.'},
  {n:3,c:'#ffb347',bg:'#221600',t:'Disable System Restore',d:'Malware can use Shadow Copies (restore points) to reinstall itself after removal. Disable System Restore before scanning. Delete all existing shadow copies to remove potential re-infection vectors.',cmds:['System Properties > System Protection > Configure > Disable System Restore','vssadmin delete shadows /all /quiet'],tip:'Exam tip: Step 3 in CompTIA sequence. Re-enable at step 8 after cleanup.'},
  {n:4,c:'#ffb347',bg:'#221600',t:'Remediate - Boot to Safe Mode or Bootable AV',d:'Safe Mode loads minimal drivers and no startup items - malware cannot load into memory. Alternatively use a bootable rescue disk (Kaspersky Rescue Disk, Windows Defender Offline) for deeper access.',cmds:['msconfig > Boot > Safe boot > Minimal','OR: Shift+Restart > Troubleshoot > Startup Settings > Safe Mode'],tip:'Exam tip: Safe Mode with Networking if you need internet for AV updates. Minimal for full isolation.'},
  {n:5,c:'#ffb347',bg:'#221600',t:'Run Anti-Malware Scans',d:'Run MULTIPLE tools - no single product catches everything. Update definitions first. Run full scans, not quick scans. Check specifically for rootkits. Standard combination: Windows Defender + Malwarebytes.',cmds:['MpCmdRun.exe -Scan -ScanType 2 (Windows Defender full scan)','MpCmdRun.exe -UpdateSignatures','msert.exe (Microsoft Safety Scanner, free download)'],tip:'Exam tip: Multiple tools is the exam answer. Defender + Malwarebytes = standard classroom pair.'},
  {n:6,c:'#3ddc84',bg:'#0d2218',t:'Remove All Identified Malware',d:'Remove all threats found. Check ALL persistence locations manually: HKCU and HKLM Run registry keys, Task Scheduler, Services list, Startup folder in AppData, browser extensions. Use Autoruns (Sysinternals) to check every autostart location.',cmds:['reg query HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Run','reg query HKLM\\Software\\Microsoft\\Windows\\CurrentVersion\\Run','schtasks /query /fo LIST /v'],tip:'Exam tip: Check all persistence mechanisms - registry Run keys, Task Scheduler, Services, Startup folder.'},
  {n:7,c:'#3ddc84',bg:'#0d2218',t:'Schedule Scans and Run Updates',d:'Patch the OS and ALL applications immediately - the vulnerability that allowed the infection still exists until patched. Configure automatic updates. Schedule regular automated scans going forward.',cmds:['Settings > Update and Security > Windows Update > Check for Updates','wuauclt /updatenow (legacy trigger)'],tip:'Exam tip: The vulnerability still exists until patched. Patching is remediation, not just maintenance.'},
  {n:8,c:'#3ddc84',bg:'#0d2218',t:'Re-enable System Restore and Create Clean Restore Point',d:'Re-enable System Restore now that the system is confirmed clean. Create a new restore point immediately. Do NOT restore to any pre-infection point - it would bring the malware back.',cmds:['System Properties > System Protection > Configure > Enable System Restore','Then: Create > name it "Clean post-removal [date]"'],tip:'Exam tip: Create restore point AFTER cleanup. Pre-infection points contain malware - delete them.'},
  {n:9,c:'#4fc3f7',bg:'#0a1a22',t:'Educate the End User',d:'Train the user on what caused the infection and how to avoid recurrence. Cover: recognising phishing, not clicking suspicious links, not installing unauthorised software, not plugging in unknown USB drives, reporting suspicious activity to IT promptly.',cmds:[],tip:'Exam tip: Education is a specifically listed required step. Never skip it.'},
  {n:10,c:'#4fc3f7',bg:'#0a1a22',t:'Document the Incident',d:'Create a full incident report: timeline, symptoms, tools used, findings, actions taken, root cause, remediation steps, recommendations. If sensitive data was exposed, notify management and follow breach notification laws (GDPR, HIPAA, PCI-DSS, etc.).',cmds:[],tip:'Exam tip: Documentation = lessons learned. Final step in both malware removal AND incident response.'},
];

const PORTS=[
  {svc:'FTP Data',port:'20',proto:'TCP',note:'Active mode data transfer, often blocked by firewalls - use passive FTP'},
  {svc:'FTP Control',port:'21',proto:'TCP',note:'FTP command channel, unencrypted - use SFTP (port 22) instead'},
  {svc:'SSH / SFTP / SCP',port:'22',proto:'TCP',note:'Encrypted shell + secure file transfer - always prefer over Telnet/FTP'},
  {svc:'Telnet',port:'23',proto:'TCP',note:'UNENCRYPTED plain text terminal - NEVER use in production'},
  {svc:'SMTP',port:'25',proto:'TCP',note:'Send email between mail servers, unencrypted relay'},
  {svc:'DNS',port:'53',proto:'UDP/TCP',note:'UDP for queries, TCP for zone transfers and large responses'},
  {svc:'DHCP Server',port:'67',proto:'UDP',note:'DHCP server listens here for broadcast discover messages'},
  {svc:'DHCP Client',port:'68',proto:'UDP',note:'DHCP client receives lease offers here'},
  {svc:'HTTP',port:'80',proto:'TCP',note:'Unencrypted web - use HTTPS (443) for anything sensitive'},
  {svc:'Kerberos',port:'88',proto:'TCP/UDP',note:'Active Directory ticket-based single sign-on authentication'},
  {svc:'POP3',port:'110',proto:'TCP',note:'Receive email, downloads and deletes from server, single device only'},
  {svc:'IMAP',port:'143',proto:'TCP',note:'Receive email, keeps on server, syncs across multiple devices'},
  {svc:'LDAP',port:'389',proto:'TCP/UDP',note:'Directory services, Active Directory queries, unencrypted'},
  {svc:'HTTPS',port:'443',proto:'TCP',note:'Encrypted web via TLS - standard for all web traffic'},
  {svc:'SMB',port:'445',proto:'TCP',note:'Windows file sharing, direct host-to-host, replaces NetBIOS 137-139'},
  {svc:'SMTPS',port:'465',proto:'TCP',note:'SMTP over SSL/TLS, encrypted email sending (some use 587)'},
  {svc:'LDAPS',port:'636',proto:'TCP',note:'LDAP over TLS, encrypted directory queries'},
  {svc:'IMAP (secure)',port:'993',proto:'TCP',note:'IMAP over TLS, encrypted email retrieval'},
  {svc:'POP3 (secure)',port:'995',proto:'TCP',note:'POP3 over TLS, encrypted email retrieval'},
  {svc:'SNMP',port:'161',proto:'UDP',note:'Network device monitoring, read via community strings'},
  {svc:'SNMP Trap',port:'162',proto:'UDP',note:'Devices send unsolicited alerts to SNMP manager'},
  {svc:'RADIUS',port:'1812/1813',proto:'UDP',note:'Remote authentication for Wi-Fi and VPN access'},
  {svc:'RDP',port:'3389',proto:'TCP',note:'Windows Remote Desktop, encrypted, change default port to harden'},
  {svc:'VNC',port:'5900',proto:'TCP',note:'Remote screen sharing, NOT encrypted by default - tunnel via SSH'},
];

const CHEAT=[
  {h:'Exam Details - 220-1202 V15',rows:[['Launched','March 25, 2025'],['Questions','Max 90 (MCQ + drag-and-drop + PBQs)'],['Time','90 minutes'],['Passing score','700 / 900 (approx 78%)'],['D1 Operating Systems','28%'],['D2 Security','28%'],['D3 Software Troubleshooting','23%'],['D4 Operational Procedures','21%']]},
  {h:'Incident Response Order',rows:[['1 Identify','Confirm and scope the incident'],['2 Contain','Isolate from network (do NOT power off)'],['3 Eradicate','Remove malware, close vulnerability'],['4 Recover','Restore from clean backup, patch, re-enable'],['5 Document','Incident report, chain of custody, lessons learned'],['Memory','I Can Eat Raw Dumplings']]},
  {h:'Malware Removal - 10 Steps',rows:[['1','Investigate and verify symptoms'],['2','Quarantine - disconnect from network'],['3','Disable System Restore'],['4','Boot to Safe Mode or bootable AV'],['5','Run anti-malware scans (multiple tools)'],['6','Remove all identified malware'],['7','Run OS and app updates, schedule scans'],['8','Re-enable System Restore, create clean restore point'],['9','Educate the end user'],['10','Document the incident']]},
  {h:'Backup Types',rows:[['Full','ALL data, slowest backup, fastest restore, most storage'],['Incremental','Changes since last backup (any). Fast backup, slow restore.'],['Differential','Changes since last full. Faster restore than incremental.'],['3-2-1 Rule','3 copies, 2 media types, 1 offsite or cloud'],['RTO','Max acceptable downtime before restore complete'],['RPO','Max acceptable data loss = backup frequency required']]},
  {h:'Wireless Security Quick Reference',rows:[['WEP','BROKEN - 24-bit IV + RC4, crackable in minutes, never use'],['WPA-TKIP','Deprecated - RC4 still used, not acceptable'],['WPA2-AES','Current standard, KRACK vulnerability - patch it'],['WPA3-SAE','Latest, SAE replaces PSK, no offline dictionary attacks'],['WPS PIN','Brute-forceable design flaw - DISABLE IT always']]},
  {h:'Social Engineering Attacks',rows:[['Phishing','Fake email, malicious link or attachment'],['Vishing','Voice/phone call social engineering'],['Smishing','SMS text-based phishing'],['Spear phishing','Targeted phishing at specific individual or org'],['Whaling','Spear phishing targeting executives (CEO, CFO)'],['QR phishing','Malicious QR codes to fake sites'],['Tailgating','Physically following someone into secured area'],['Shoulder surfing','Watching someone type credentials']]},
  {h:'Key Repair Commands',rows:[['sfc /scannow','Scan and repair Windows system files (Admin required)'],['dism /online /cleanup-image /restorehealth','Repair Windows image via Windows Update'],['bootrec /fixmbr','Rewrite Master Boot Record'],['bootrec /fixboot','Rewrite active partition boot sector'],['bootrec /rebuildbcd','Rebuild Boot Configuration Data'],['chkdsk C: /f /r','Fix filesystem errors and scan bad sectors'],['ipconfig /flushdns','Clear DNS resolver cache'],['gpupdate /force','Force reapply all Group Policy settings']]},
  {h:'Encryption Quick Reference',rows:[['AES','Symmetric, 128/256-bit, BitLocker, WPA2'],['RSA','Asymmetric, 2048+ bits, TLS, certificates, signing'],['SHA-256','Hashing ONLY - cannot be reversed, file integrity'],['MD5','Hashing, weak, checksums only'],['BitLocker','Windows FDE, requires TPM 1.2+, Pro/Enterprise only'],['EFS','File-level encryption, NTFS only, tied to user account']]},
  {h:'Windows Editions',rows:[['Home','No BitLocker, no domain, no gpedit, no RDP host, no Hyper-V'],['Pro','+ BitLocker, domain join, gpedit, RDP host, Hyper-V'],['Pro for Workstations','+ ReFS, persistent memory, 4 CPUs, 6TB RAM'],['Enterprise','+ AppLocker, DirectAccess, volume licensing'],['Win11 requirements','UEFI + TPM 2.0 + 64-bit CPU + 4GB RAM + 64GB storage']]},
  {h:'Physical Security Controls',rows:[['Man-trap','Two-door airlock, prevents tailgating'],['Badge/key card','Controlled entry, full audit trail'],['CCTV','Deterrent and evidence'],['Cable lock','Kensington lock for laptops'],['Clean desk policy','Sensitive info locked away when not in use'],['Privacy screen','Prevents shoulder surfing']]},
  {h:'Safety and Disposal',rows:[['Class C fire','Electrical: CO2, dry chemical, clean agent ONLY - never water'],['ESD wrist strap','Required when handling PCBs, RAM, CPUs'],['LOTO','Lockout/tagout before working on powered equipment'],['Degaussing','Erases HDDs and magnetic tapes - DOES NOT work on SSDs'],['CRT monitors','Contain lead - certified e-waste recycler required'],['Batteries','NEVER landfill - recycling centres only'],['SDS (MSDS)','Safety Data Sheet - OSHA required for any chemical on-site']]},
  {h:'6-Step Troubleshooting Methodology',rows:[['1','Identify the problem'],['2','Establish theory of probable cause'],['3','Test the theory'],['4','Establish plan of action'],['5','Implement solution or escalate'],['6','Verify full system functionality'],['7','Document findings and lessons learned']]},
];

const DEEPDIVE=[
  // ── OBJ 1.1 ──────────────────────────────────────────────
  {obj:'1.1',domain:'d1',title:'Windows Editions',sections:[
    {h:'Windows 10 Minimum Hardware (per edition)',rows:[
      ['Home / Pro','CPU: 1 GHz | RAM: 1 GB (32-bit) / 2 GB (64-bit) | Storage: 16 GB (32-bit) / 20 GB (64-bit) | GPU: DirectX 9 | Display: 800×600'],
      ['Pro for Workstations','Same minimums as Pro — designed for server-grade hardware: max 4 physical CPUs, max 6 TB RAM'],
      ['Enterprise','Same minimums as Pro — deployed via volume licensing (MAK/KMS/ADBA), identical hardware caps to Pro (2 CPUs, 2 TB RAM)'],
    ]},
    {h:'Windows 11 Hardware Requirements (ALL editions)',rows:[
      ['CPU','1 GHz or faster, minimum 2 cores, 64-bit only — 32-bit Windows 11 does NOT exist'],
      ['RAM','Minimum 4 GB (up from 2 GB on Win 10)'],
      ['Storage','Minimum 64 GB (up from 20 GB on Win 10)'],
      ['Firmware','UEFI with Secure Boot capable — Legacy BIOS NOT supported'],
      ['TPM','TPM 2.0 required and enforced — cannot bypass without registry hack (unsupported)'],
      ['GPU','DirectX 12 compatible, WDDM 2.0 driver or later'],
      ['Display','9" or larger, HD (720p) minimum resolution'],
      ['Internet','Required for Home initial setup; recommended for Pro; not required for Enterprise/Education domain join'],
    ]},
    {h:'Edition Feature Matrix',type:'matrix',rows:[
      ['Feature','Home','Pro','Pro WS','Enterprise'],
      ['BitLocker FDE','✗','✓','✓','✓'],
      ['BitLocker To Go','✗','✓','✓','✓'],
      ['Domain Join (AD)','✗','✓','✓','✓'],
      ['Azure AD Join','✓','✓','✓','✓'],
      ['gpedit.msc (Local GPO)','✗','✓','✓','✓'],
      ['RDP Host (accept connections)','✗','✓','✓','✓'],
      ['Hyper-V','✗','✓','✓','✓'],
      ['Windows Sandbox','✗','✓','✓','✓'],
      ['ReFS Filesystem','✗','✗','✓','✗'],
      ['Persistent Memory (NVDIMMs)','✗','✗','✓','✓'],
      ['Max Physical CPUs','1','2','4','2'],
      ['Max RAM (Win 10)','128 GB','2 TB','6 TB','2 TB'],
      ['Max RAM (Win 11)','128 GB','2 TB','6 TB','2 TB'],
      ['AppLocker','✗','✗','✗','✓'],
      ['DirectAccess','✗','✗','✗','✓'],
      ['BranchCache','✗','✗','✗','✓'],
      ['LTSC availability','✗','✗','✗','✓'],
    ]},
    {h:'Upgrade Paths',rows:[
      ['Home → Pro','Supported in-place — purchase upgrade license or enter Pro product key'],
      ['Pro → Enterprise','License key change only — no data loss, no reinstall — add KMS/ADBA activation'],
      ['Home/Pro → Pro WS','Not a direct consumer upgrade — typically OEM or enterprise deployment'],
      ['32-bit → 64-bit','CLEAN INSTALL REQUIRED — no in-place path exists regardless of edition'],
      ['Win 10 → Win 11','Free upgrade — requires all Win 11 hardware requirements — run PC Health Check tool to verify'],
      ['Win 11 downgrade','NOT supported in-place — 10-day rollback window post-upgrade, then clean install required'],
      ['Edition downgrade','NOT supported in-place — e.g. Pro to Home requires clean install'],
    ]},
    {h:'Key Edition-Only Tools & Features',rows:[
      ['gpedit.msc','Pro+ only — Local Group Policy editor — Home users cannot open this at all'],
      ['BitLocker','Pro+ only — Home users must use 3rd-party encryption (VeraCrypt) or device encryption (if TPM present)'],
      ['Hyper-V','Pro+ only — Type 1 hypervisor — requires SLAT-capable CPU + 4 GB RAM + virtualization in BIOS'],
      ['Remote Desktop Host','Pro+ only — Home can only be an RDP CLIENT, cannot accept incoming connections'],
      ['ReFS','Pro for Workstations only — Resilient File System — data integrity, auto-repair, no max file/volume size limit'],
      ['AppLocker','Enterprise only — controls which apps users can run — per-executable, per-publisher, per-hash rules'],
      ['Windows Defender Credential Guard','Enterprise + specific hardware — isolates credentials in Hyper-V container'],
    ]},
  ]},

  // ── OBJ 1.3 ──────────────────────────────────────────────
  {obj:'1.3',domain:'d1',title:'Windows Features & Tools',sections:[
    {h:'Task Manager — All Tabs',rows:[
      ['Processes','Running apps + background processes — CPU / Memory / Disk / Network / GPU per process — right-click > End Task'],
      ['Performance','Real-time graphs: CPU, Memory, Disk (each drive), Network (each adapter), GPU — open Resource Monitor from here'],
      ['App history','Cumulative resource usage per app since last reset — useful for identifying background-heavy apps'],
      ['Startup','Programs that auto-start at login — Impact column (High/Medium/Low/None) — right-click > Disable to remove from boot'],
      ['Users','Active user sessions and their resource usage — Disconnect or Sign Off from here'],
      ['Details','Full flat process list with PID, status, CPU%, Memory, User — Set Affinity (CPU pinning), Set Priority, End Process Tree'],
      ['Services','All services — right-click to Start/Stop/Restart — click "Open Services" to go to services.msc'],
    ]},
    {h:'Event Viewer — Channels',rows:[
      ['Windows Logs > Application','App-mode events: crashes (Error), warnings, info from installed applications and .NET runtime'],
      ['Windows Logs > Security','Audit events: logon/logoff, account changes, file access, privilege use — requires audit policy enabled'],
      ['Windows Logs > System','OS-level events: driver failures, service start/stop, hardware errors, time sync, Windows Update'],
      ['Windows Logs > Setup','OS installation, Windows Update installation/removal, role/feature changes'],
      ['Windows Logs > Forwarded Events','Events pushed from remote machines via Windows Event Forwarding (WEF) + Windows Remote Management'],
      ['Applications and Services Logs','Vendor-specific logs: Microsoft > Windows > Bits-Client, PowerShell, Windows Defender, etc.'],
    ]},
    {h:'Must-Know Event IDs (Security Log)',rows:[
      ['4624','Successful account logon — Logon Type 2=interactive, 3=network, 4=batch, 5=service, 10=remote interactive (RDP)'],
      ['4625','Failed logon — repeated failures = brute force — check SubStatus code for reason (bad password vs locked account)'],
      ['4634/4647','Account logoff (4634=OS initiated, 4647=user initiated)'],
      ['4648','Logon using explicit credentials (runas) — lateral movement indicator'],
      ['4672','Special privileges assigned to new logon — admin token created'],
      ['4720','New user account created'],
      ['4726','User account deleted'],
      ['4740','Account locked out — shows which machine triggered it'],
      ['4756','Member added to security-enabled universal group (e.g. Domain Admins)'],
      ['7045','New service installed — common malware persistence vector — check service binary path'],
      ['41','Kernel power — unexpected reboot/BSOD — system did not shut down cleanly'],
    ]},
    {h:'System Tools Reference',rows:[
      ['msinfo32','Full hardware + software inventory: CPU, RAM, BIOS version, IRQs, installed drivers, environment variables'],
      ['perfmon','Performance Monitor — real-time counters — Data Collector Sets for long-term logging — baseline creation'],
      ['resmon','Resource Monitor — per-process CPU/memory/disk/network detail — see which process holds a file lock'],
      ['perfmon /rel','Reliability Monitor — stability timeline — correlate crashes and BSODs with Windows Updates and installs'],
      ['mmc','Microsoft Management Console — build custom admin consoles by adding snap-ins (certmgr, gpmc, etc.)'],
      ['compmgmt.msc','Computer Management — one console: Device Manager, Disk Mgmt, Event Viewer, Services, Local Users'],
      ['dxdiag','DirectX Diagnostic — GPU name/driver/VRAM, DirectX version, display driver version, sound devices'],
      ['msconfig','System Configuration — Boot tab (safe mode options), Services tab (hide MS services), Startup tab link'],
      ['winver','Shows Windows version, build number, and edition — exact info for support tickets'],
    ]},
    {h:'Registry Hives — Complete Detail',rows:[
      ['HKLM\\SYSTEM','Hardware config, driver settings, services list, current control set — loads at boot before any user logs in'],
      ['HKLM\\SOFTWARE','All-users installed software, Windows settings, .NET, COM registrations'],
      ['HKLM\\SAM','Local Security Account Manager — local user accounts and password hashes — protected, unreadable by non-SYSTEM'],
      ['HKLM\\SECURITY','Local security policy settings — protected, requires SYSTEM access'],
      ['HKCU','Current user profile: desktop background, app preferences, mapped drives — loaded from C:\\Users\\<name>\\NTUSER.DAT'],
      ['HKCR','File type associations (.pdf → Adobe) + COM/ActiveX object registration — merge of HKLM and HKCU Classes keys'],
      ['HKU','All loaded user profiles — HKCU is just HKU\\<SID> for the current user'],
      ['HKCC','Current hardware profile — thin pointer into HKLM\\SYSTEM\\CurrentControlSet\\Hardware Profiles\\Current'],
      ['Run key (all-users)','HKLM\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run — malware places here for persistence across all users'],
      ['Run key (per-user)','HKCU\\SOFTWARE\\Microsoft\\Windows\\CurrentVersion\\Run — per-user startup'],
      ['RunOnce keys','Same paths with \\RunOnce — execute once then auto-delete — used by installers and malware'],
      ['Value types','REG_SZ=string | REG_DWORD=32-bit int | REG_QWORD=64-bit int | REG_BINARY=hex bytes | REG_MULTI_SZ=multi-line | REG_EXPAND_SZ=string with %env% variables'],
    ]},
  ]},

  // ── OBJ 1.6 ──────────────────────────────────────────────
  {obj:'1.6',domain:'d1',title:'Windows Networking',sections:[
    {h:'IP Address Types',rows:[
      ['DHCP assigned','Server assigns IP, subnet, gateway, DNS — lease renews at 50% and 87.5% of lease duration'],
      ['APIPA (169.254.x.x)','Automatic Private IP Addressing — self-assigned when DHCP unreachable — not routable — signals DHCP failure'],
      ['Static IP','Manually set: IP + subnet mask + default gateway + DNS1 + DNS2 — use for servers, printers, infrastructure'],
      ['Alternate configuration','Win feature: static fallback when DHCP unavailable — configured in adapter settings > IPv4 > Alternate tab'],
      ['IPv6 link-local','fe80::/10 — auto-generated from MAC (EUI-64) — always active — scope is local segment only'],
      ['IPv6 global unicast','2000::/3 — routable IPv6 — assigned by ISP or SLAAC/DHCPv6'],
    ]},
    {h:'Windows Firewall Profiles',rows:[
      ['Domain profile','Applied when PC is joined to a domain and can reach a Domain Controller — IT-managed, most permissive'],
      ['Private profile','User-selected "home" or "work" trusted network — allows discovery and file sharing'],
      ['Public profile','Default for all new networks — blocks inbound connections, no discovery — use for untrusted networks (airports, hotels)'],
      ['Exam note','Each profile has independent rules — changing one does NOT affect the others — malware often enables rules on all profiles'],
    ]},
    {h:'Windows Firewall Key Configuration',rows:[
      ['wf.msc','Windows Firewall with Advanced Security — full inbound/outbound rule management'],
      ['Inbound rules','Controls who can initiate connections TO this machine — block specific ports or allow specific apps'],
      ['Outbound rules','Controls what this machine can connect TO — permissive by default — restrict for high-security endpoints'],
      ['Connection security rules','IPSec rules for authenticated/encrypted connections between machines'],
      ['netsh advfirewall','CLI: export/import policy, enable/disable profiles, add rules — scripting and remote management'],
      ['Port exception example','New-NetFirewallRule -DisplayName "Allow 8080" -Direction Inbound -Protocol TCP -LocalPort 8080 -Action Allow'],
    ]},
    {h:'Network Sharing & SMB',rows:[
      ['SMB1','Legacy — vulnerable to EternalBlue/WannaCry — DISABLED by default in modern Windows — never re-enable'],
      ['SMB2','Windows Vista+ — improved performance, compound requests — still in wide use'],
      ['SMB3','Windows 8/2012+ — encryption (SMB 3.0+), multichannel, RDMA support — use this'],
      ['Administrative shares','C$, D$, ADMIN$, IPC$ — hidden shares for admins — the $ suffix hides from network browse lists'],
      ['net share','View or create shares from CMD — net share ShareName=C:\\Folder /grant:Everyone,READ'],
      ['UNC path','\\\\server\\share or \\\\192.168.1.10\\share — Universal Naming Convention'],
    ]},
    {h:'VPN Protocols',rows:[
      ['PPTP','Port 1723 TCP — MS-CHAPv2 — BROKEN — dictionary attacks on the handshake — never use'],
      ['L2TP/IPSec','Port 1701/500/4500 UDP — secure — needs PSK or certificate — common in enterprise — blocked by strict NAT'],
      ['SSTP','Port 443 TCP — SSL/TLS encapsulation — passes through most firewalls — Windows-native client'],
      ['IKEv2/IPSec','Port 500/4500 UDP — fastest reconnection (MOBIKE) — ideal for mobile roaming — Win 7+ native'],
      ['OpenVPN','Port 1194 UDP (configurable) — TLS-based — very secure — requires client software — most flexible'],
      ['WireGuard','Port 51820 UDP — modern cryptography — fastest protocol — simplest config — growing enterprise use'],
      ['Split tunnel','Only traffic to VPN-defined routes goes through tunnel — rest via local ISP — reduces bandwidth on VPN'],
      ['Full tunnel','ALL traffic routed through VPN — internet traffic inspected by corporate proxy — more secure, higher latency'],
    ]},
  ]},

  // ── OBJ 1.9 ──────────────────────────────────────────────
  {obj:'1.9',domain:'d1',title:'OS Installation & Configuration',sections:[
    {h:'Installation Types',rows:[
      ['Clean install','Formats target partition — no previous data/apps retained — required for: 32→64-bit, edition downgrade, corrupt OS'],
      ['In-place upgrade','Runs setup.exe from within Windows — keeps apps and personal files — same architecture required'],
      ['Image deployment','MDT or WDS push pre-built image via network (PXE) — used for bulk deployments — fastest for 100+ PCs'],
      ['Repair install','Setup.exe with "Upgrade" option while running broken Windows — repairs OS files, keeps all data — gentler than clean install'],
      ['Unattend.xml','Answer file for unattended installs — pre-fills all setup prompts — used with MDT/WDS or USB deployments'],
      ['Sysprep /generalize','Removes machine-specific info (SID, hostname) before imaging — must run before capturing a reference image'],
    ]},
    {h:'Boot Methods',rows:[
      ['USB boot','Most common — create with Windows Media Creation Tool, Rufus, or WinPE — set USB as first boot device in UEFI'],
      ['PXE (network boot)','Preboot eXecution Environment — NIC broadcasts, DHCP server provides boot server IP, TFTP downloads boot files — requires WDS server'],
      ['DVD/optical','Legacy — still valid for exam — slow — same process as USB boot'],
      ['Internal partition','Boot from recovery partition or secondary OS on same disk — multi-boot via BCD'],
    ]},
    {h:'Partitioning: MBR vs GPT',rows:[
      ['MBR max disk size','2 TB per disk — partitions beyond 2 TB are inaccessible'],
      ['MBR max partitions','4 primary partitions (or 3 primary + 1 extended with logical drives)'],
      ['MBR firmware','Works with legacy BIOS — also works with UEFI in CSM/compatibility mode'],
      ['GPT max disk size','18.8 exabytes — no practical limit'],
      ['GPT max partitions','128 partitions by default in Windows'],
      ['GPT firmware','Requires UEFI — Windows 11 requires GPT + UEFI + Secure Boot'],
      ['GPT backup table','Stores a copy of the partition table at the end of the disk — self-healing capability'],
      ['mbr2gpt /convert /allowFullOS','Safe in-place conversion MBR→GPT without data loss — required before enabling Win 11 on MBR disk'],
      ['diskpart convert gpt','DESTROYS ALL DATA on disk — do NOT use on a live system disk — only on empty disks'],
    ]},
    {h:'Post-Installation Checklist',rows:[
      ['1. Windows Update','Run immediately after install — OS + drivers + .NET + security patches — reboot until no more pending'],
      ['2. Check Device Manager','devmgmt.msc — yellow ! = missing driver — install chipset, GPU, NIC, audio from manufacturer site'],
      ['3. Activate Windows','Settings > System > Activation — 30-day grace — feature loss if not activated (personalization locked, watermark)'],
      ['4. Create user accounts','Add standard user accounts for daily use — avoid using built-in Administrator for daily work'],
      ['5. Enable BitLocker','Pro+ only — Settings > Privacy & Security > Device Encryption — back up recovery key immediately'],
      ['6. Join domain or Azure AD','Settings > Accounts > Access work or school — requires Pro/Enterprise + domain admin credentials'],
      ['7. Install AV/security','Windows Defender active by default — verify Controlled Folder Access enabled for ransomware protection'],
      ['8. Set power plan','Control Panel > Power Options — Balanced (default), High Performance (servers/desktops), Power Saver (battery)'],
    ]},
  ]},

  // ── OBJ 1.10 / 1.11 ──────────────────────────────────────
  {obj:'1.10/1.11',domain:'d1',title:'macOS & Linux',sections:[
    {h:'macOS Key Tools & Features',rows:[
      ['Finder','File manager — equivalent to Windows Explorer — sidebar shortcuts, Quick Look (Space), AirDrop'],
      ['Terminal','bash or zsh shell — full POSIX command line — same commands as Linux — Applications > Utilities'],
      ['Time Machine','Built-in incremental backup to external drive or NAS — hourly snapshots, keeps hourly for 24h, daily for 1 month, weekly thereafter'],
      ['FileVault','Full-disk AES-128 XTS encryption — enabled in System Preferences > Security & Privacy — recovery key via Apple ID or local key'],
      ['Disk Utility','Format, partition, repair, SMART status — First Aid = fsck equivalent — verify before erase'],
      ['Gatekeeper','Controls which apps can run: App Store only / App Store + identified developers / anywhere — System Preferences > Security'],
      ['Spotlight (Cmd+Space)','System-wide instant search — files, apps, email, web — equivalent to Windows Search'],
      ['Force Quit (Cmd+Opt+Esc)','Kill frozen apps — equivalent to End Task in Task Manager'],
      ['Activity Monitor','CPU, Memory, Disk, Network, Energy per process — equivalent to Task Manager'],
      ['iCloud','Cloud sync for files, Keychain (passwords), photos, settings — Apple ecosystem equivalent to OneDrive'],
      ['Homebrew (brew)','Third-party CLI package manager — brew install wget — not built-in but widely used for tools'],
    ]},
    {h:'macOS File System & Paths',rows:[
      ['APFS','Apple File System — default since macOS High Sierra — SSD-optimized, snapshots, cloning, encryption built-in'],
      ['HFS+','Legacy — older Macs, some HDDs — Time Machine drives still use HFS+'],
      ['/Applications','Installed applications — drag app to here to install, drag to Trash to uninstall'],
      ['/Users/<name>','User home directory — equivalent to C:\\Users\\<name>'],
      ['/etc','System configuration files — equivalent to Windows registry/System32'],
      ['/var/log','System logs — Console.app shows these graphically'],
      ['/Library vs ~/Library','System-wide Library vs user Library — preferences, caches, app support files'],
    ]},
    {h:'Linux Key Commands (Obj 1.11)',rows:[
      ['ls -la','List ALL files (including hidden dot-files) with permissions, owner, size, date'],
      ['chmod 755 file','Set permissions: Owner=rwx(7), Group=r-x(5), Others=r-x(5) | 4=read 2=write 1=execute'],
      ['chown user:group file','Change file owner and group — chown -R for recursive directory change'],
      ['sudo command','Run single command as root — preferred over su — logs who ran what in /var/log/auth.log'],
      ['apt/apt-get','Debian/Ubuntu package manager — apt install pkg / apt update / apt upgrade / apt remove'],
      ['yum / dnf','RHEL/CentOS/Fedora — yum install pkg | dnf is the modern replacement'],
      ['systemctl','Manage systemd services — systemctl start/stop/restart/status/enable/disable servicename'],
      ['ps aux','List ALL running processes with PID, CPU%, MEM%, command — ps aux | grep apache'],
      ['top / htop','Real-time process viewer — q to quit — htop is color-coded interactive version'],
      ['df -h','Disk filesystem usage — human-readable — shows all mounted filesystems'],
      ['grep -r "text" /path','Search file contents recursively — -i=case insensitive — -n=show line numbers'],
      ['find / -name "*.conf"','Search filesystem by filename — 2>/dev/null suppresses permission errors'],
      ['ip addr / ifconfig','Show network interfaces and IP addresses — ip addr is modern, ifconfig is legacy'],
      ['man command','Manual page for any command — spacebar=next page, q=quit'],
    ]},
    {h:'Linux File Permissions',rows:[
      ['Permission string','rwxr-xr-- : positions 1-3=owner, 4-6=group, 7-9=others | r=4 w=2 x=1'],
      ['chmod 777','rwxrwxrwx — everyone can read, write, execute — AVOID (too permissive)'],
      ['chmod 755','rwxr-xr-x — owner=full, group+others=read+execute — standard for directories and executables'],
      ['chmod 644','rw-r--r-- — owner=read+write, group+others=read only — standard for files'],
      ['chmod 600','rw------- — owner only, no access for anyone else — use for SSH keys (~/.ssh/id_rsa)'],
      ['chmod +x file','Add execute permission for all — shorthand instead of numeric'],
      ['SUID bit (4xxx)','Set User ID — file runs as owner, not caller — chmod 4755 — security risk if misconfigured'],
    ]},
  ]},

  // ── OBJ 2.1 ──────────────────────────────────────────────
  {obj:'2.1',domain:'d2',title:'Security Measures',sections:[
    {h:'Authentication Factors',rows:[
      ['Something you KNOW','Password, PIN, passphrase, security question — weakest single factor — stolen by phishing, keyloggers, shoulder surfing'],
      ['Something you HAVE','Smart card, hardware token (RSA SecurID, YubiKey), TOTP authenticator app (Google Authenticator), push notification, badge/CAC'],
      ['Something you ARE','Biometrics: fingerprint, facial recognition, iris scan, voice print, behavioral — cannot be changed if compromised'],
      ['Somewhere you ARE','Geolocation, IP address, GPS — contextual factor — used in conditional access policies'],
      ['MFA definition','Requires 2+ DIFFERENT factor types — two passwords is NOT MFA — password + OTP = MFA — password + PIN = NOT MFA (both are knowledge)'],
      ['Windows Hello','Biometric (face/fingerprint) + device-bound PIN — PIN is tied to this specific device, not reusable elsewhere — backed by TPM'],
    ]},
    {h:'Account Security Policies',rows:[
      ['Least privilege','Minimum permissions needed — no more — reduces blast radius if account is compromised'],
      ['Separation of duties','No single person can complete a sensitive action alone — two-person integrity — prevents fraud'],
      ['Account lockout threshold','Failed attempts before lockout — recommended 3-5 — 0 = never lock (vulnerable to brute force)'],
      ['Lockout duration','Minutes locked — 0 = requires admin unlock — for high-security environments'],
      ['Password min length','8+ general, 12+ privileged, 15+ admin — longer = more entropy — passphrases recommended'],
      ['Password complexity','3 of 4: uppercase, lowercase, numbers, special characters'],
      ['Password history','Last 24 passwords cannot be reused — prevents recycling old passwords'],
      ['Max password age','90 days typical — 0 = never expires — balance security vs user friction'],
      ['Rename/disable default accounts','Built-in Administrator and Guest — attackers know default names — rename + disable or delete Guest'],
    ]},
    {h:'Endpoint Security Tools',rows:[
      ['Antivirus/Anti-malware','Signature-based + heuristic detection — real-time file scanning — Windows Defender built-in'],
      ['EDR','Endpoint Detection & Response — behavioral analysis, threat hunting, automated quarantine — CrowdStrike, SentinelOne, Defender for Endpoint'],
      ['MDR','Managed Detection & Response — outsourced EDR with 24/7 human SOC analysts — for orgs without security team'],
      ['XDR','Extended Detection & Response — correlates endpoints + network + cloud + email — single-pane-of-glass visibility'],
      ['DLP','Data Loss Prevention — blocks sensitive data leaving via email/USB/print — enforces classification policies'],
      ['SIEM','Security Info & Event Management — aggregates all logs, correlates events, alerts on anomalies — Splunk, QRadar, Sentinel'],
      ['SOAR','Security Orchestration, Automation & Response — automates response playbooks triggered by SIEM alerts'],
      ['Patch management','WSUS (on-prem), SCCM, Intune — automated patch deployment — monthly Patch Tuesday + emergency patches'],
    ]},
    {h:'Encryption at Rest vs In Transit',rows:[
      ['At rest (full disk)','BitLocker (Win), FileVault (macOS), LUKS (Linux) — protects data if drive is physically stolen'],
      ['At rest (file-level)','EFS (Windows/NTFS only) — encrypts individual files — tied to user certificate — does NOT protect removed drive'],
      ['In transit (TLS/HTTPS)','TLS 1.2+ for web traffic — TLS 1.3 preferred — HTTPS on port 443 — certificate validates server identity'],
      ['In transit (SSH)','Port 22 — replaces Telnet/FTP — asymmetric key exchange + symmetric session — file transfer via SFTP/SCP'],
      ['In transit (IPSec)','Network-layer encryption — used in VPNs and site-to-site tunnels — AH (integrity) + ESP (confidentiality)'],
      ['TPM role','Stores encryption keys, measurements, certificates in tamper-resistant chip — keys never leave TPM in plaintext'],
    ]},
  ]},

  // ── OBJ 2.2 ──────────────────────────────────────────────
  {obj:'2.2',domain:'d2',title:'Wireless Security Protocols',sections:[
    {h:'Protocol Evolution & Status',rows:[
      ['WEP (1997)','RC4 + 24-bit IV — IV reuse allows passive cracking in minutes — COMPLETELY BROKEN — exam: "never use"'],
      ['WPA-TKIP (2003)','RC4 still used, TKIP adds per-packet key mixing + MIC — DEPRECATED — not acceptable for new deployments'],
      ['WPA2-CCMP/AES (2004)','AES-128 encryption, CCMP replaces TKIP — CURRENT STANDARD — KRACK (2017) mitigated by patching — still acceptable'],
      ['WPA3-SAE (2018)','SAE (Dragonfly handshake) replaces PSK — no offline dictionary attacks — forward secrecy — BEST CHOICE if available'],
      ['WPS PIN','8-digit PIN, 4+4 digit structure = only 11,000 combos for second half — Pixie Dust offline attack — ALWAYS DISABLE'],
    ]},
    {h:'WPA2/WPA3 Personal vs Enterprise',rows:[
      ['Personal (PSK)','Single pre-shared passphrase for all users — SOHO/home — no individual accountability — rotating requires all device updates'],
      ['Enterprise (802.1X)','Per-user authentication with own credentials — RADIUS server required — full audit trail per user/device'],
      ['RADIUS server','Remote Authentication Dial-In User Service — port 1812 (auth) + 1813 (accounting) — NPS on Windows, FreeRADIUS on Linux'],
      ['802.1X flow','Client → Authenticator (AP) → Authentication Server (RADIUS) — AP is middle-man, never sees credentials directly'],
      ['EAP-TLS','Most secure — requires certificate on BOTH server AND client — prevents evil twin even without user awareness'],
      ['PEAP','Protected EAP — password in TLS tunnel — only server cert required — most common enterprise deployment'],
      ['EAP-TTLS','Similar to PEAP — tunnels legacy auth (PAP, CHAP) — supports non-Windows clients'],
    ]},
    {h:'Wireless Attack Types',rows:[
      ['Evil twin','Rogue AP with same SSID + stronger signal — users auto-connect — all traffic intercepted — mitigation: VPN, verify server cert'],
      ['Deauth flood','802.11 management frame spoofing — disconnects clients from legitimate AP — used to force reconnect to evil twin'],
      ['KRACK (2017)','Key Reinstallation Attack — targets WPA2 4-way handshake — requires client-side + router firmware patching — WPA3 immune'],
      ['PMKID attack','Offline attack on WPA2 PSK — capture single packet from AP — crack passphrase offline — weak passphrases vulnerable'],
      ['WPS Pixie Dust','Offline attack against WPS PIN — cracks in seconds on vulnerable routers — only fix is disabling WPS'],
      ['War driving','Mapping Wi-Fi networks from vehicle — find vulnerable networks — illegal to connect without permission'],
      ['Bluejacking','Send unsolicited BT messages — nuisance — requires physical proximity (10m)'],
      ['Bluebugging','Exploit BT to take control of device — access contacts, calls, messages — keep BT off when not in use'],
    ]},
    {h:'Wi-Fi Security Best Practices',rows:[
      ['Use WPA3-SAE','Or WPA2-AES minimum — never WEP or TKIP — if devices cannot do WPA2, replace them'],
      ['Disable WPS','No legitimate use case — only provides attack surface'],
      ['Strong passphrase','12+ characters, mix of types, no dictionary words — especially for WPA2-Personal'],
      ['Enterprise for orgs','Deploy 802.1X for per-user auth and audit trail — RADIUS server required'],
      ['Client isolation','Prevents clients on same AP from talking to each other — important on guest networks'],
      ['Monitoring','Wireless IDS/IPS to detect rogue APs, deauth floods, evil twins'],
    ]},
  ]},

  // ── OBJ 2.5 ──────────────────────────────────────────────
  {obj:'2.5',domain:'d2',title:'Windows Security Configuration',sections:[
    {h:'UAC Levels — All 4',rows:[
      ['Always notify (max)','Prompts for ALL changes — built-in Windows settings changes too — most secure — most interruptions'],
      ['Notify when apps change (dim) — DEFAULT','Prompts when third-party apps make system changes — does NOT prompt for Windows built-in tools — desktop dims (secure desktop)'],
      ['Notify when apps change (no dim)','Same as above but desktop does NOT darken — malware can potentially spoof the dialog — weaker'],
      ['Never notify (off)','No prompts for ANY change — NEVER disable in production — massive attack surface increase'],
      ['Standard user behavior','At any UAC level, standard users must provide admin credentials — UAC level only affects admin accounts\' consent prompts'],
    ]},
    {h:'Local Security Policy — Key Settings (secpol.msc)',rows:[
      ['Account Lockout Threshold','3–5 failed attempts — 0 = never lock (bad) — applies to local accounts'],
      ['Account Lockout Duration','0 = must be manually unlocked by admin — good for preventing automated attacks'],
      ['Reset Lockout Counter After','Minutes until failed counter resets — set equal to lockout duration'],
      ['Minimum Password Length','8+ general, 12+ privileged — applies to local accounts'],
      ['Password Must Meet Complexity','Requires 3 of 4: uppercase, lowercase, numbers, special chars'],
      ['Maximum Password Age','Days before forced change — 90 days common — 0 = never expires'],
      ['Enforce Password History','Number of previous passwords blocked from reuse — 24 recommended'],
      ['Audit Logon Events — Success','Logs Event ID 4624 — track all successful logins — essential for forensics'],
      ['Audit Logon Events — Failure','Logs Event ID 4625 — detect brute force — should always be enabled'],
      ['Audit Account Management','Logs user/group creation, deletion, changes — Event IDs 4720-4740 range'],
    ]},
    {h:'NTFS Permissions — Full Detail',rows:[
      ['Full Control','Read + Write + Modify + Delete + Change Permissions + Take Ownership'],
      ['Modify','Read + Write + Delete — cannot change permissions or take ownership'],
      ['Read & Execute','View and run files — automatically inherited by subfolders'],
      ['List Folder Contents','View folder contents only — folders only, not files'],
      ['Read','View file content and attributes — read-only'],
      ['Write','Create + modify + write attributes — does NOT include Delete'],
      ['Combined rule (network)','NTFS AND Share permissions both apply — MOST RESTRICTIVE wins'],
      ['Explicit Deny','Always overrides Allow — regardless of group membership — use sparingly'],
      ['Effective permissions','Right-click file > Properties > Security > Advanced > Effective Access — test without logging in as user'],
    ]},
    {h:'Windows Defender Advanced Features',rows:[
      ['Controlled Folder Access','Blocks unauthorized apps from writing to protected folders — anti-ransomware — enable in Defender Security Center'],
      ['Exploit Protection','DEP, ASLR, CFG, SEHOP — kernel-level protections — customizable per-application in Security Center'],
      ['Core Isolation / Memory Integrity','Virtualization-based protection — isolates kernel in hypervisor — blocks unsigned drivers — requires compatible hardware'],
      ['Attack Surface Reduction (ASR)','Block Office macros, script abuse, email attachment execution — configurable via Intune/GPO/PowerShell'],
      ['Cloud-delivered protection','Sends suspicious file hashes to Microsoft cloud — near-instant verdict for unknown files — requires internet'],
      ['Tamper protection','Prevents malware or users from disabling Defender via registry — cannot be disabled without admin + local access'],
      ['MpCmdRun.exe -Scan -ScanType 2','Full scan from command line — useful in Safe Mode or scripts'],
      ['MpCmdRun.exe -UpdateSignatures','Force signature update — run before scanning to get latest definitions'],
    ]},
  ]},

  // ── OBJ 2.8 ──────────────────────────────────────────────
  {obj:'2.8',domain:'d2',title:'Data Destruction & Disposal',sections:[
    {h:'Destruction Methods by Storage Type',rows:[
      ['HDD — Overwriting','DoD 5220.22-M: 3-pass write (0, 1, random) — NIST 800-88 Clear — effective for functional drives — slow but data-safe option'],
      ['HDD — Degaussing','Powerful magnetic field collapses magnetic domains — fast, renders drive unusable — DOES NOT work on SSDs — drive is permanently destroyed'],
      ['HDD — Physical shredding','Industrial shredder to ≤2mm fragments — highest assurance — required for classified disposal — certificate of destruction issued'],
      ['SSD — ATA Secure Erase','Firmware command that resets all cells — vendor-specific — effective when drive is functional — NIST 800-88 compliant'],
      ['SSD — Crypto Erase','If self-encrypting drive (SED): delete the encryption key — all data instantly unreadable — fastest method — requires hardware encryption'],
      ['SSD — Manufacturer tool','Samsung Magician, Crucial Storage Executive, etc. — vendor-specific secure erase — more reliable than generic ATA command'],
      ['SSD — Overwriting','Partially effective — wear leveling means some blocks may not be overwritten — not recommended as sole method'],
      ['SSD — Physical destruction','Shredding to ≤2mm — highest assurance — especially for drives with failed ATA Secure Erase'],
      ['Flash/USB drives','Same as SSD — degaussing useless — use crypto erase or physical destruction'],
      ['Optical media (CD/DVD)','Shredding or incineration — degaussing does nothing — cross-cut shredder minimum'],
      ['Paper','Cross-cut or micro-cut shredder — minimum DIN 66399 Level P-4 for sensitive documents'],
    ]},
    {h:'CRITICAL Exam Facts',rows:[
      ['DEGAUSSING SSDs','COMPLETELY INEFFECTIVE — SSDs store data electrically (NAND flash), not magnetically — magnetic field does nothing'],
      ['ATA Secure Erase vs wipe','ATA Secure Erase is a hardware command — more thorough than software overwriting on SSDs due to wear leveling'],
      ['Certificate of destruction','Required for HIPAA, SOX, PCI-DSS, GDPR compliance — document the chain of custody through disposal'],
      ['Data remanence','Residual data that persists after deletion — deletion only removes directory entry — use secure erase to eliminate'],
      ['Cloud data destruction','Request provider proof of deletion — contractual requirement in SLAs — regulatory frameworks may require this'],
    ]},
    {h:'Compliance Requirements',rows:[
      ['HIPAA','Healthcare — PHI must be sanitized per NIST 800-88 before disposal — violations up to $1.9M per violation category'],
      ['SOX','Financial — 7-year record retention — then certified destruction — applies to all financial records'],
      ['PCI-DSS','Payment card data — cardholder data on media must be destroyed before disposal — quarterly inventory'],
      ['GDPR','EU data — "right to erasure" — must be able to prove deletion — applies to cloud data too'],
      ['NIST 800-88','Guidelines for Media Sanitization — defines Clear, Purge, Destroy levels — US government standard'],
    ]},
  ]},

  // ── OBJ 2.9 ──────────────────────────────────────────────
  {obj:'2.9',domain:'d2',title:'SOHO Network Security',sections:[
    {h:'Router Hardening — Full Checklist',rows:[
      ['1. Change default credentials','Admin username AND password — default credentials are published for every router model online'],
      ['2. Update firmware','Routers have security patches — check manufacturer site monthly or enable auto-update if available'],
      ['3. Disable WPS','No legitimate use — Pixie Dust and brute force attacks crack it — disable in all routers'],
      ['4. Use WPA3 or WPA2-AES','Minimum WPA2-AES — never WEP or WPA-TKIP — if device requires WEP, replace the device'],
      ['5. Use strong Wi-Fi passphrase','12+ characters — no dictionary words — change default passphrase that came with router'],
      ['6. Change default SSID','Generic names reveal manufacturer and model — aids targeted attacks — do not use name/address as SSID'],
      ['7. Enable router firewall + SPI','Stateful Packet Inspection — drops unsolicited inbound connections — verify enabled in router settings'],
      ['8. Disable remote management','HTTP/HTTPS remote admin should be OFF — reduces attack surface — only enable if specifically needed with strong password'],
      ['9. Enable guest network','Separate VLAN — internet access only — isolated from main LAN — use for IoT and visitors'],
      ['10. Disable SSID broadcast (weak)','Hides SSID from casual scan — NOT a real security control — hidden SSIDs are trivially discovered — layer on top of WPA3, not instead'],
      ['11. MAC address filtering (weak)','Whitelist of allowed MACs — MACs are broadcast in clear and easily spoofed — weak deterrent only'],
      ['12. Disable unused services','Telnet, FTP, UPnP, WAN ping — each is an attack surface — disable all you do not actively use'],
    ]},
    {h:'Network Segmentation',rows:[
      ['VLAN','Virtual LAN — Layer 2 logical separation — IoT on VLAN 20, servers VLAN 10, users VLAN 30 — requires managed switch'],
      ['Guest network','Router feature — separate SSID + VLAN — internet-only — cannot reach main LAN devices — for visitors + IoT'],
      ['DMZ','Demilitarized Zone — isolated segment for public-facing servers — dual-firewall setup: internet firewall + internal firewall'],
      ['Port forwarding','Forward specific external port to internal host — exposes internal service to internet — use only when necessary, restrict by source IP if possible'],
      ['NAT','Network Address Translation — hides all internal IPs behind one public IP — implicit firewall for inbound connections'],
      ['UPnP','Universal Plug and Play — allows devices to automatically open ports in router — SECURITY RISK — disable on router'],
    ]},
    {h:'Content Filtering & DNS Security',rows:[
      ['DNS filtering','Block malicious/inappropriate domains at DNS level — OpenDNS, Cloudflare Gateway, Pi-hole, Cisco Umbrella'],
      ['Hosts file','C:\\Windows\\System32\\drivers\\etc\\hosts — local DNS overrides — malware modifies this to redirect sites — check if browser redirects occur'],
      ['URL filtering','Proxy or next-gen firewall blocks specific URL categories — gambling, adult, social media — content policy enforcement'],
      ['DNSSEC','Cryptographic signing of DNS records — prevents DNS spoofing/poisoning — validate at resolver'],
      ['DNS over HTTPS (DoH)','Encrypts DNS queries — prevents ISP/attacker from seeing which domains you query — built into Win 11 and modern browsers'],
    ]},
  ]},

  // ── OBJ 3.1 ──────────────────────────────────────────────
  {obj:'3.1',domain:'d3',title:'Windows Troubleshooting',sections:[
    {h:'CompTIA 6-Step Troubleshooting Methodology',rows:[
      ['1. Identify the problem','Gather info: what are symptoms, when did it start, what changed? — reproduce the issue — question the user without leading'],
      ['2. Theory of probable cause','Start with the obvious — check the simple stuff first (is it plugged in?) — think hardware vs software vs network vs user error'],
      ['3. Test the theory','If confirmed: go to step 4 — if NOT confirmed: try next theory or escalate — don\'t skip testing'],
      ['4. Plan of action','How will you fix it? Identify side effects — will this affect other users? Plan rollback if fix fails'],
      ['5. Implement or escalate','Execute the fix — if beyond your scope, escalate with full documentation — don\'t guess on production systems'],
      ['6. Verify + prevent recurrence','Confirm fix worked with user — check for related symptoms — implement preventive measures'],
      ['7. Document','What was the problem, root cause, fix, lessons learned — update KB article if applicable'],
    ]},
    {h:'Performance Troubleshooting',rows:[
      ['High CPU — first step','Task Manager > Details tab — sort by CPU — identify the process — check if svchost.exe (use tasklist /svc to identify service)'],
      ['High CPU — malware check','Unknown processes, random names, high network + CPU = possible cryptominer or botnet — scan with Defender + Malwarebytes'],
      ['High RAM','Task Manager Details > Memory column — 32-bit apps limited to ~2 GB virtual — check for memory leaks in Event Viewer'],
      ['100% Disk usage','Task Manager > Disk column — Windows Update, Superfetch/SysMain, antivirus scan, failing drive — check with resmon'],
      ['Slow boot','Startup tab in Task Manager — disable High impact items — msconfig > disable non-MS services — check SSD health'],
      ['Thermal throttling','CPU/GPU reduce clock speed when overheating — HWMonitor/HWiNFO — clean dust from heatsink — reapply thermal paste'],
    ]},
    {h:'Network Troubleshooting — Full Sequence',rows:[
      ['Step 1 — Physical','Cable LED on NIC and switch — try different cable, different port — Wi-Fi signal strength — restart NIC in Device Manager'],
      ['Step 2 — ipconfig','Is there an IP? APIPA (169.254.x.x) = DHCP server unreachable — 0.0.0.0 = no IP at all — run ipconfig /release then /renew'],
      ['Step 3 — ping 127.0.0.1','Loopback — tests local TCP/IP stack is functional — if fails: reinstall TCP/IP stack (netsh int ip reset)'],
      ['Step 4 — ping default gateway','Tests local LAN segment — if fails: NIC, cable, or switch port issue — no WAN needed for this'],
      ['Step 5 — ping 8.8.8.8','Tests internet routing — bypasses DNS entirely — if fails: ISP or router issue'],
      ['Step 6 — ping google.com','Tests DNS resolution — if Step 5 works but this fails: DNS problem — change DNS server or ipconfig /flushdns'],
      ['Step 7 — ipconfig /flushdns','Clears cached DNS entries — fixes stale records pointing to wrong IP'],
      ['Step 8 — tracert / pathping','Identifies which hop drops packets — pathping = tracert + per-hop packet loss statistics (takes ~5 minutes)'],
    ]},
    {h:'Boot Troubleshooting',rows:[
      ['No POST','Hardware failure — strip to minimum (1 RAM stick, no GPU using onboard) — listen for beep codes — check power connections'],
      ['POST then "OS not found"','MBR/GPT/BCD corrupt — boot to WinRE — run bootrec /fixmbr then /fixboot then /rebuildbcd'],
      ['BSOD every boot','Note stop code — boot Safe Mode — Device Manager > rollback last driver — check Event Viewer System log'],
      ['Startup repair loop','WinRE > Startup Repair (automated) — if fails: System Restore to earlier point — if fails: Reset this PC > Keep my files'],
      ['BitLocker recovery screen','TPM changed (hardware swap, UEFI update) — enter 48-digit recovery key — stored in AD, Microsoft account, or USB'],
      ['Inaccessible Boot Device (7B)','Wrong storage controller driver in boot — reinstall with correct driver — check UEFI storage mode (AHCI vs RAID vs NVMe)'],
    ]},
    {h:'Common Symptoms & Causes',rows:[
      ['Blue screen (BSOD)','Driver conflict, bad RAM, hardware failure — note the STOP code — check minidump in C:\\Windows\\Minidump'],
      ['Application crashes','Check Event Viewer Application log — missing DLL (reinstall/VC++ redist) — compatibility mode — corrupted install'],
      ['Sluggish performance','Startup items, insufficient RAM, failing HDD, malware, Windows Update in progress, too little free disk space (<10%)'],
      ['No internet, LAN works','DNS failure — ping 8.8.8.8 test — or default gateway / routing issue — ipconfig /flushdns — change DNS server'],
      ['Clock wrong after restart','CMOS battery dead — replace CR2032 battery — also affects certificate validation (wrong date = cert errors)'],
      ['File access denied','NTFS permissions issue — check ownership — or UAC: run as administrator — or file is locked by running process'],
    ]},
  ]},

  // ── OBJ 4.3 ──────────────────────────────────────────────
  {obj:'4.3',domain:'d4',title:'Backup & Recovery',sections:[
    {h:'Backup Type Comparison',type:'matrix',rows:[
      ['Type','Speed (backup)','Speed (restore)','Storage','Archive bit reset'],
      ['Full','Slowest','Fastest (1 set)','Most','Yes'],
      ['Incremental','Fastest','Slowest (full + all incrementals)','Least','Yes'],
      ['Differential','Medium','Fast (full + latest diff only)','Medium','No'],
      ['Snapshot','Near-instant','Near-instant','Shared','N/A'],
    ]},
    {h:'Backup Types — Exam Details',rows:[
      ['Full backup','ALL selected data — archive bit irrelevant — slowest to create — fastest to restore — single set needed'],
      ['Incremental','Only data changed since ANY last backup — resets archive bit — need full + every incremental in sequence to restore'],
      ['Differential','Data changed since the LAST FULL ONLY — does NOT reset archive bit — each diff grows until next full — only need full + latest diff'],
      ['Snapshot (VSS)','Point-in-time copy via Volume Shadow Copy — nearly instant — used in VMs, Storage Spaces, cloud — not a substitute for offsite backup'],
      ['Synthetic full','Created by merging previous full + incrementals at backup server — no access to source needed — storage efficient — modern backup software feature'],
      ['Mirror','Exact copy of source — no versioning, no history — deleted source = deleted backup — fast restore but risky'],
    ]},
    {h:'Restore Scenario Examples',rows:[
      ['Full only restore','Single step — restore from last full — may mean more data loss depending on full frequency'],
      ['Full + incremental','Full (Sun) + Mon + Tue + Wed incrementals = Wed state — most media sets, slowest restore'],
      ['Full + differential','Full (Sun) + latest diff (Wed) = Wed state — only 2 sets regardless of how many diffs taken'],
      ['Grandfather-Father-Son (GFS)','Daily=son (keep 7), Weekly full=father (keep 4), Monthly full=grandfather (keep 12) — classic retention scheme'],
    ]},
    {h:'Recovery Metrics',rows:[
      ['RTO','Recovery Time Objective — max acceptable DOWNTIME — "systems must be back in 4 hours" — drives infrastructure redundancy decisions'],
      ['RPO','Recovery Point Objective — max acceptable DATA LOSS in time — "cannot lose more than 1 hour of data" — drives backup frequency'],
      ['MTTR','Mean Time To Repair — average time to fix a failure — lower = better — includes detection + diagnosis + repair + verification'],
      ['MTBF','Mean Time Between Failures — average uptime between failures — higher = more reliable — used for hardware procurement planning'],
      ['RTO vs RPO','RTO = how long systems are down | RPO = how much data is lost — these are DIFFERENT and independent targets'],
    ]},
    {h:'3-2-1 and Extended Rules',rows:[
      ['3-2-1 rule','3 copies of data — 2 different media types (HDD + cloud, tape + NAS) — 1 offsite or cloud location'],
      ['3-2-1-1-0','Extended: +1 air-gapped/immutable copy + 0 errors (all backups verified by test restore) — modern ransomware-resistant standard'],
      ['Air-gapped backup','Completely disconnected from network — ransomware cannot encrypt it — tape offline, USB unplugged, cloud with immutability'],
      ['Immutable backup','Cannot be modified or deleted for a defined retention period — object-lock in S3, WORM tape — ransomware cannot touch it'],
      ['Test restores','Backups are worthless if untested — perform full restore tests regularly — document the results'],
    ]},
  ]},

  // ── OBJ 4.8 ──────────────────────────────────────────────
  {obj:'4.8',domain:'d4',title:'Scripting',sections:[
    {h:'Script Types Comparison',rows:[
      ['PowerShell (.ps1)','Windows-primary, cross-platform (v7+) — .NET access — verb-noun cmdlets — best for Windows admin, AD, Azure, cloud'],
      ['Bash (.sh)','Linux/macOS default shell — POSIX standard — file ops, process management, cron jobs — fast for sysadmin tasks'],
      ['Python (.py)','Cross-platform — data processing, APIs, automation, ML — huge stdlib and pip ecosystem — most readable syntax'],
      ['Batch (.bat/.cmd)','Legacy Windows CMD — simple sequential execution — limited logic (IF/FOR/GOTO) — still common in enterprise for compatibility'],
      ['VBScript (.vbs)','Legacy via Windows Script Host — being replaced by PowerShell — still found in older enterprise GPO scripts'],
    ]},
    {h:'PowerShell Execution Policies',rows:[
      ['Restricted','DEFAULT — no scripts run at all — only interactive commands — must change before any .ps1 will execute'],
      ['AllSigned','Scripts must be signed by trusted publisher — most secure for production — requires PKI infrastructure'],
      ['RemoteSigned','Local scripts run freely — downloaded scripts must be signed — RECOMMENDED for admin workstations'],
      ['Unrestricted','All scripts run — warns before running downloaded scripts — not recommended for production'],
      ['Bypass','No restrictions, no warnings — used in automated CI/CD pipelines where policy is managed elsewhere'],
      ['Get-ExecutionPolicy','Check current policy — Get-ExecutionPolicy -List shows all scope levels'],
      ['Set-ExecutionPolicy RemoteSigned -Scope CurrentUser','Set for current user only — does not require admin — preferred scope for individual scripts'],
      ['PowerShell.exe -ExecutionPolicy Bypass -File script.ps1','Run single script bypassing policy — does NOT permanently change the system policy'],
    ]},
    {h:'PowerShell Key Concepts',rows:[
      ['Verb-Noun cmdlets','Get-Process, Stop-Service, New-Item, Set-ExecutionPolicy, Remove-Item, Test-Connection'],
      ['Pipeline ( | )','Get-Process | Where-Object {$_.CPU -gt 10} | Sort-Object CPU -Descending | Select-Object -First 5'],
      ['Variables','$name = "Alice" | $count = 5 | $arr = @(1,2,3) | $hash = @{key="val"}'],
      ['ForEach-Object','Import-Csv users.csv | ForEach-Object { New-ADUser -Name $_.Name -SamAccountName $_.Sam }'],
      ['Get-Help cmdlet','Get-Help Get-Process -Full | -Examples | -Online — built-in docs for every cmdlet'],
      ['PSRemoting','Invoke-Command -ComputerName server01 -ScriptBlock {Get-Process} — run scripts on remote machines'],
      ['Modules','Import-Module ActiveDirectory — extend PowerShell with new cmdlets — auto-imports in PS 5.1+'],
    ]},
    {h:'Common Script Use Cases',rows:[
      ['Bulk user creation','Import-Csv new_users.csv | ForEach-Object { New-ADUser ... } — provision 100 accounts in seconds'],
      ['Password reset','Set-ADAccountPassword -Identity "jsmith" -Reset -NewPassword (ConvertTo-SecureString "NewP@ss1" -AsPlainText -Force)'],
      ['Audit local admins','Get-LocalGroupMember -Group "Administrators" | Export-Csv admins.csv'],
      ['Check running services','Get-Service | Where-Object {$_.Status -eq "Running"} | Sort-Object DisplayName'],
      ['Scheduled backup','robocopy C:\\Data \\\\backup\\Data /E /MIR /LOG:backup.log — run nightly via Task Scheduler'],
      ['Log analysis','Get-EventLog -LogName Security -InstanceId 4625 -Newest 100 | Export-Csv failed_logins.csv'],
      ['Patch status','Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 10 — list recent patches'],
    ]},
  ]},

  // ── OBJ 4.9 ──────────────────────────────────────────────
  {obj:'4.9',domain:'d4',title:'Remote Access Technologies',sections:[
    {h:'RDP — Remote Desktop Protocol',rows:[
      ['Port','3389 TCP — change default port to harden against automated scanning (security by obscurity — not a real fix)'],
      ['Edition requirement','Pro / Enterprise / Education can HOST RDP — Home can only be a CLIENT (connect out, not accept connections)'],
      ['Enable RDP','Settings > System > Remote Desktop > On — or System Properties > Remote tab > Allow remote connections'],
      ['mstsc.exe','Microsoft Terminal Services Client — built-in RDP client — mstsc /v:server /f (fullscreen) /admin (console session)'],
      ['Network Level Auth (NLA)','Authenticates BEFORE full session opens — prevents anonymous connection to Windows login — enabled by default Win 8+'],
      ['RDP security','Never expose port 3389 directly to internet — use VPN or Remote Desktop Gateway — BlueKeep, DejaBlue CVEs target open RDP'],
      ['Remote Desktop Gateway','HTTPS-based RDP proxy — clients connect via port 443 — no need to open 3389 on firewall — enterprise solution'],
    ]},
    {h:'VPN Protocol Comparison',rows:[
      ['PPTP','MS-CHAPv2 auth — crackable offline — DEPRECATED — never use — only exists for legacy compatibility'],
      ['L2TP/IPSec','Secure — port 500/1701/4500 UDP — requires PSK or certificate — can be blocked by strict NAT/PAT'],
      ['SSTP','TLS over port 443 TCP — passes through most firewalls/proxies — Windows-native client only'],
      ['IKEv2/IPSec','Port 500/4500 UDP — MOBIKE: seamless reconnect when switching between Wi-Fi and cellular — ideal for mobile'],
      ['OpenVPN','Port 1194 UDP (configurable) — open source — highly secure — requires client software install — very flexible'],
      ['WireGuard','Modern, minimal codebase — UDP 51820 — fastest protocol — simple key-pair config — growing enterprise adoption'],
      ['Split vs full tunnel','Split = only VPN-destined routes through tunnel | Full = ALL traffic through VPN including internet browsing'],
    ]},
    {h:'Remote Management (Windows)',rows:[
      ['WinRM','Windows Remote Management — Enable-PSRemoting to activate — WS-Management protocol — port 5985 (HTTP)/5986 (HTTPS)'],
      ['PowerShell Remoting','Invoke-Command, Enter-PSSession — uses WinRM — encrypted — requires WinRM enabled on target'],
      ['RSAT','Remote Server Administration Tools — manage AD, DNS, DHCP, Hyper-V from workstation — install via Optional Features'],
      ['MMC snap-in remoting','Computer Management, Event Viewer, Device Manager can connect to remote machines — right-click > Connect to another computer'],
      ['Intune / MEM','Cloud MDM/EMM — manage Windows, iOS, Android at scale — push policies, apps, compliance settings from portal'],
      ['SCCM / ConfigMgr','On-premises — OS deployment, software distribution, patch management, inventory — larger orgs'],
    ]},
    {h:'SSH & Cross-Platform Remote Access',rows:[
      ['SSH (port 22)','Encrypted terminal — built into Windows 10/11 (OpenSSH) — ssh user@server — primary tool for Linux/macOS remote management'],
      ['SSH key auth','ssh-keygen generates key pair — public key on server (~/.ssh/authorized_keys) — more secure than password — no brute force possible'],
      ['SFTP','SSH File Transfer Protocol — secure file transfer over SSH — same port 22 — replaces unencrypted FTP'],
      ['SCP','Secure Copy — scp file.txt user@server:/path — one-time transfer over SSH — simpler than SFTP for scripts'],
      ['Telnet','Port 23 — UNENCRYPTED — credentials and data visible in plain text — ONLY use to test port connectivity, never for real management'],
      ['VNC','Port 5900 — cross-platform screen share — NOT encrypted by default — must tunnel through SSH or VPN — RealVNC, TightVNC'],
    ]},
    {h:'Third-Party Remote Tools',rows:[
      ['TeamViewer','Cross-platform — NAT traversal via cloud relay — no firewall config — consumer and enterprise — audit log'],
      ['AnyDesk','Lightweight — low latency — 256-bit AES — alternative to TeamViewer — growing enterprise adoption'],
      ['Remote Assistance (msra.exe)','Built-in Windows — user sends invitation — technician views/controls with user watching — helpdesk scenarios'],
      ['Chrome Remote Desktop','Browser extension + Google account — quick personal use — tied to Google ecosystem — not enterprise-grade'],
    ]},
  ]},
];

// ─────────────────────────────────────────────────────────
// STATE
// ─────────────────────────────────────────────────────────
let page='home';
let fcDom='all',fcCards=[],fcIdx=0,fcFlip=false;
let qzDom='all',qzCards=[],qzIdx=0,qzAns=false,qzSco=0;
let refDom='d1';
let cliCat='all';
let drillCards=[...PORTS],drillIdx=0,drillFlip=false,drillR=0,drillW=0;

function lp(){try{return JSON.parse(localStorage.getItem('a1202')||'{}')}catch(e){return{}}}
function sp(){try{localStorage.setItem('a1202',JSON.stringify(P))}catch(e){}}
let P=lp();
if(!P.r)P.r=0;if(!P.w)P.w=0;if(!P.qr)P.qr=0;if(!P.qt)P.qt=0;if(!P.str)P.str=0;if(!P.bd)P.bd={};

// ─────────────────────────────────────────────────────────
// ROUTING — multi-page: each section is its own HTML file
// ─────────────────────────────────────────────────────────
{
  const _f=window.location.pathname.split('/').pop()||'index.html';
  const _m={'index.html':'home','flashcards.html':'fc','quiz.html':'qz','reference.html':'ref',
    'cli.html':'cli','malware.html':'mal','ports.html':'ports','cheatsheet.html':'cs',
    'progress.html':'prog','deep-dive.html':'deep'};
  page=_m[_f]||'home';
}

function go(p){
  const f={home:'index.html',fc:'flashcards.html',qz:'quiz.html',ref:'reference.html',
    cli:'cli.html',mal:'malware.html',ports:'ports.html',cs:'cheatsheet.html',
    prog:'progress.html',deep:'deep-dive.html'};
  window.location.href=f[p]||'index.html';
}
function goFC(d){window.location.href='flashcards.html?domain='+d;}

function initNav(){
  const m={home:'nav-home',fc:'nav-fc',qz:'nav-qz',ref:'nav-ref',cli:'nav-cli',
    mal:'nav-mal',ports:'nav-ports',cs:'nav-cs',prog:'nav-prog',deep:'nav-deep'};
  const el=document.getElementById(m[page]);
  if(el)el.classList.add('on');
}

if(page==='deep'){window.addEventListener('hashchange',renderDeepDive);}

// ─────────────────────────────────────────────────────────
// FILTER BARS
// ─────────────────────────────────────────────────────────
function mkFilters(cid,active,cb){
  const c=document.getElementById(cid);
  c.innerHTML='';
  DOMS.forEach(d=>{
    const b=document.createElement('button');
    b.className='fb'+(d.id===active?' on':'');
    b.textContent=d.id==='all'?'All Domains':d.short;
    b.onclick=()=>cb(d.id);
    c.appendChild(b);
  });
}

// ─────────────────────────────────────────────────────────
// FLASHCARDS
// ─────────────────────────────────────────────────────────
function initFC(){
  mkFilters('fc-filters',fcDom,d=>{fcDom=d;fcIdx=0;fcFlip=false;initFC();});
  fcCards=fcDom==='all'?[...FC]:FC.filter(c=>c.d===fcDom);
  if(fcIdx>=fcCards.length)fcIdx=0;
  renderFC();
}
function renderFC(){
  if(!fcCards.length)return;
  const c=fcCards[fcIdx];
  const dom=DOMS.find(d=>d.id===c.d);
  document.getElementById('fc-inner').classList.toggle('flip',fcFlip);
  document.getElementById('fc-dt').textContent=dom?dom.label.toUpperCase():'';
  document.getElementById('fc-dt2').textContent='ANSWER';
  document.getElementById('fc-q').textContent=c.q;
  document.getElementById('fc-a').textContent=c.a;
  document.getElementById('fc-ctr').textContent=(fcIdx+1)+' / '+fcCards.length;
  const tag=document.getElementById('fc-tag');
  tag.className='tag tag-'+c.d;
  tag.textContent=dom?dom.label:'';
  document.getElementById('fc-bar').style.width=Math.round((fcIdx+1)/fcCards.length*100)+'%';
}
function flipCard(){fcFlip=!fcFlip;renderFC();}
function fcNext(){fcIdx=(fcIdx+1)%fcCards.length;fcFlip=false;renderFC();}
function fcPrev(){fcIdx=(fcIdx-1+fcCards.length)%fcCards.length;fcFlip=false;renderFC();}
function mark(ok){
  const c=fcCards[fcIdx];
  if(ok){P.r++;P.str++;}else{P.w++;P.str=0;}
  if(!P.bd[c.d])P.bd[c.d]={r:0,w:0};
  if(ok)P.bd[c.d].r++;else P.bd[c.d].w++;
  sp();updateSB();fcNext();
}
function shuffleFC(){
  for(let i=fcCards.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[fcCards[i],fcCards[j]]=[fcCards[j],fcCards[i]];}
  fcIdx=0;fcFlip=false;renderFC();
}

// ─────────────────────────────────────────────────────────
// QUIZ
// ─────────────────────────────────────────────────────────
function initQZ(){
  mkFilters('qz-filters',qzDom,d=>{qzDom=d;qzIdx=0;qzSco=0;qzAns=false;initQZ();});
  qzCards=qzDom==='all'?[...QZ]:QZ.filter(q=>q.d===qzDom);
  for(let i=qzCards.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[qzCards[i],qzCards[j]]=[qzCards[j],qzCards[i]];}
  renderQZ();
}
function renderQZ(){
  const area=document.getElementById('qz-area');
  if(!qzCards.length){area.innerHTML='<p style="color:var(--tx2)">No questions for this domain.</p>';return;}
  if(qzIdx>=qzCards.length){
    const pct=Math.round(qzSco/qzCards.length*100);
    const pass=pct>=75;
    P.qr+=qzSco;P.qt+=qzCards.length;sp();updateSB();
    area.innerHTML=`<div class="res-card"><div class="res-pct" style="color:${pass?'var(--gn)':'var(--rd)'}">${pct}%</div><div class="res-lbl">${qzSco} of ${qzCards.length} correct</div><div class="res-grade ${pass?'gp':'gf'}">${pass?'PASS':'NEEDS WORK'}</div><p style="color:var(--tx2);font-size:13px;margin-bottom:1.5rem;">Exam pass = 700/900 (~78%). ${pass?'You are in range. Keep going.':'Focus on weak domains in Reference and Flashcards.'}</p><div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;"><button class="btn btn-ac" onclick="qzIdx=0;qzSco=0;qzAns=false;initQZ();">Try again</button><button class="btn btn-gh" onclick="go('ref')">Review reference &rarr;</button></div></div>`;
    return;
  }
  const q=qzCards[qzIdx];
  const dom=DOMS.find(d=>d.id===q.d);
  const opts=q.opts.map((o,i)=>`<button class="qopt" id="o${i}" onclick="answerQZ(${i})"><span class="qltr">${String.fromCharCode(65+i)}</span><span>${o}</span></button>`).join('');
  area.innerHTML=`<div class="qcard"><div class="qmeta"><span class="qtag">${dom?dom.label:''} &bull; Q${qzIdx+1} of ${qzCards.length}</span><span class="qsco">${qzSco} correct</span></div><div class="qq">${q.q}</div><div class="qopts">${opts}</div><div id="qexp"></div></div><div class="qnav"><button class="btn btn-ac" id="qnxt" style="display:none" onclick="nextQZ()">Next &rarr;</button></div>`;
  qzAns=false;
}
function answerQZ(sel){
  if(qzAns)return;
  qzAns=true;
  const q=qzCards[qzIdx];
  const ok=sel===q.ans;
  if(ok)qzSco++;
  document.querySelectorAll('.qopt').forEach((b,i)=>{
    b.disabled=true;
    if(i===q.ans)b.classList.add('cor');
    else if(i===sel&&!ok)b.classList.add('wrg');
  });
  document.getElementById('qexp').innerHTML=`<div class="exp"><strong>${ok?'Correct!':'Incorrect.'}</strong> ${q.exp}</div>`;
  document.getElementById('qnxt').style.display='block';
}
function nextQZ(){qzIdx++;qzAns=false;renderQZ();}

// ─────────────────────────────────────────────────────────
// REFERENCE
// ─────────────────────────────────────────────────────────
function initRef(){
  mkFilters('ref-filters',refDom,d=>{refDom=d;initRef();});
  const sec=REF[refDom]||[];
  document.getElementById('ref-area').innerHTML=sec.map(s=>`<div class="rcard"><div class="rhead">${s.title}</div><table class="rtbl">${s.rows.map(([k,v])=>`<tr><td>${k}</td><td>${v}</td></tr>`).join('')}</table></div>`).join('');
}

// ─────────────────────────────────────────────────────────
// CLI
// ─────────────────────────────────────────────────────────
function initCLI(){renderCLItable();filterCLI();}
function setCC(cat,btn){
  cliCat=cat;
  document.querySelectorAll('.cli-tb .fb').forEach(b=>b.classList.remove('on'));
  btn.classList.add('on');
  filterCLI();
}
function filterCLI(){
  const q=(document.getElementById('cli-s').value||'').toLowerCase();
  const tbody=document.getElementById('ctbody');
  let vis=0;
  Array.from(tbody.querySelectorAll('tr')).forEach(tr=>{
    if(tr.classList.contains('csr'))return;
    const cat=tr.dataset.cat||'';
    const txt=(tr.dataset.srch||'').toLowerCase();
    const cm=cliCat==='all'||cat===cliCat;
    const qm=!q||txt.includes(q);
    tr.classList.toggle('hid',!(cm&&qm));
    if(cm&&qm)vis++;
  });
  let sr=null,sv=false;
  Array.from(tbody.querySelectorAll('tr')).forEach(tr=>{
    if(tr.classList.contains('csr')){if(sr)sr.classList.toggle('hid',!sv);sr=tr;sv=false;}
    else if(!tr.classList.contains('hid')){sv=true;}
  });
  if(sr)sr.classList.toggle('hid',!sv);
  document.getElementById('cli-cnt').textContent=vis+' commands';
}
function renderCLItable(){
  const tbody=document.getElementById('ctbody');
  const badge={cmd:'<span class="cbadge cb-cmd">CMD</span>',bash:'<span class="cbadge cb-sh">BASH</span>'};
  let lastS='',html='';
  CLI_DATA.forEach(r=>{
    if(r.s&&r.s!==lastS){lastS=r.s;html+=`<tr class="csr"><td colspan="5">${r.s}</td></tr>`;}
    const nc=r.nt==='warn'?'tn w':r.nt==='tip'?'tn t':'tn';
    const srch=[r.cmd,r.syn,r.w,r.n,r.cat].join(' ').replace(/"/g,'&quot;');
    html+=`<tr data-cat="${r.cat}" data-srch="${srch}"><td class="tc">${r.cmd}</td><td>${badge[r.sh]||''}</td><td class="ts">${r.syn}</td><td class="tw">${r.w}</td><td class="${nc}">${r.n}</td></tr>`;
  });
  tbody.innerHTML=html;
}

// ─────────────────────────────────────────────────────────
// MALWARE
// ─────────────────────────────────────────────────────────
function renderMalware(){
  document.getElementById('mal-area').innerHTML=MALWARE.map(s=>`
    <div class="step">
      <div class="stepn-wrap"><div class="stepn" style="background:${s.bg};border-color:${s.c};color:${s.c}">${s.n}</div></div>
      <div class="stepb">
        <div class="step-t">${s.t}</div>
        <div class="step-d">${s.d}</div>
        ${s.cmds.length?'<ul class="step-c">'+s.cmds.map(c=>`<li>${c}</li>`).join('')+'</ul>':''}
        ${s.tip?`<div class="step-tip">&#127919; ${s.tip}</div>`:''}
      </div>
    </div>`).join('');
}

// ─────────────────────────────────────────────────────────
// PORTS DRILL
// ─────────────────────────────────────────────────────────
function initPorts(){
  document.getElementById('ports-ref').innerHTML=PORTS.map(p=>`<tr style="border-bottom:1px solid var(--bd)"><td style="padding:7px 12px;font-family:'JetBrains Mono',monospace;font-size:13px;font-weight:700;color:var(--ac);">${p.port}</td><td style="padding:7px 12px;font-size:11px;color:var(--tx3);">${p.proto}</td><td style="padding:7px 12px;font-size:13px;color:var(--tx);">${p.svc}</td><td style="padding:7px 12px;font-size:12px;color:var(--tx2);">${p.note}</td></tr>`).join('');
}
function startDrill(){
  drillCards=[...PORTS];
  shuffleDrill();
}
function shuffleDrill(){
  for(let i=drillCards.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[drillCards[i],drillCards[j]]=[drillCards[j],drillCards[i]];}
  drillIdx=0;drillFlip=false;drillR=0;drillW=0;
  renderDrill();
}
function renderDrill(){
  if(!drillCards.length)return;
  const p=drillCards[drillIdx%drillCards.length];
  document.getElementById('p-svc').textContent=p.svc;
  document.getElementById('p-proto').textContent=p.proto;
  document.getElementById('p-num').textContent=p.port;
  document.getElementById('p-note').textContent=p.note;
  document.getElementById('p-ans').style.display=drillFlip?'block':'none';
  document.getElementById('p-hint').textContent=drillFlip?'[click to hide]':'[click to reveal port number]';
  document.getElementById('drill-score').textContent=drillCards.length?`${drillR} right / ${drillW} wrong`:'';
}
function togglePort(){drillFlip=!drillFlip;renderDrill();}
function dRight(){drillR++;drillFlip=false;drillIdx=(drillIdx+1)%drillCards.length;renderDrill();}
function dWrong(){drillW++;drillFlip=false;drillIdx=(drillIdx+1)%drillCards.length;renderDrill();}

// ─────────────────────────────────────────────────────────
// CHEAT SHEET
// ─────────────────────────────────────────────────────────
function renderCS(){
  document.getElementById('cs-area').innerHTML=CHEAT.map(s=>`<div class="cs-section"><div class="cs-head">${s.h}</div><table class="cs-tbl">${s.rows.map(([k,v])=>`<tr><td>${k}</td><td>${v}</td></tr>`).join('')}</table></div>`).join('');
}

// ─────────────────────────────────────────────────────────
// DEEP DIVE
// ─────────────────────────────────────────────────────────
let deepDom='all',deepQ='',deepSel=null;

function renderDeepDive(){
  const hash=window.location.hash.slice(1);
  const idx=parseInt(hash);
  if(!isNaN(idx)&&idx>=0&&idx<DEEPDIVE.length){deepSel=idx;_deepDetail(idx);}
  else{deepSel=null;_deepList();}
}

function _deepList(){
  const sr=document.getElementById('deep-search-row');
  if(sr)sr.style.display='';
  mkFilters('deep-filters',deepDom,d=>{deepDom=d;deepSel=null;renderDeepDive();});
  const q=deepQ.toLowerCase();
  const hits=DEEPDIVE.map((o,i)=>({o,i})).filter(({o})=>{
    const dm=deepDom==='all'||o.domain===deepDom;
    if(!q)return dm;
    const text=[o.obj,o.title,...o.sections.flatMap(s=>[s.h,...s.rows.map(r=>r.join(' '))])].join(' ').toLowerCase();
    return dm&&text.includes(q);
  });
  const area=document.getElementById('deep-area');
  if(!hits.length){area.innerHTML='<p style="color:var(--tx2);padding:2rem;">No objectives match.</p>';return;}
  area.innerHTML=`<div class="deep-grid">${hits.map(({o,i})=>{
    const dom=DOMS.find(d=>d.id===o.domain);
    const preview=o.sections.slice(0,3).map(s=>s.h).join(' &bull; ')+(o.sections.length>3?'&hellip;':'');
    return`<div class="deep-obj-card" onclick="window.location.hash='${i}'">
      <div style="display:flex;align-items:center;gap:8px;margin-bottom:9px;">
        <span class="obj-num">OBJ ${o.obj}</span>
        <span class="tag tag-${o.domain}">${dom?dom.short:''}</span>
        <span style="margin-left:auto;font-family:'JetBrains Mono',monospace;font-size:10px;color:var(--tx3)">${o.sections.length} sections</span>
      </div>
      <div class="hc-t">${o.title}</div>
      <div class="hc-d" style="margin-top:6px;line-height:1.6;">${preview}</div>
    </div>`;
  }).join('')}</div>`;
}

function _buildSecHTML(s){
  const isMatrix=s.type==='matrix';
  if(isMatrix){
    const [hdr,...drows]=s.rows;
    const tbl=`<table class="deep-mtbl"><thead><tr>${hdr.map((h,i)=>`<th${i>0?' style="width:82px;"':''}>${h}</th>`).join('')}</tr></thead><tbody>${drows.map(r=>`<tr>${r.map((c,i)=>{
      if(i===0)return`<td style="text-align:left;color:var(--tx);font-size:12px;">${c}</td>`;
      const col=c==='✓'||c==='Yes'?'var(--gn)':c==='✗'||c==='No'?'var(--rd)':'var(--tx2)';
      return`<td style="color:${col};font-weight:${c==='✓'||c==='✗'?'700':'400'}">${c}</td>`;
    }).join('')}</tr>`).join('')}</tbody></table>`;
    return`<div class="obj-sec-h">${s.h}</div>${tbl}`;
  }
  const tbl=`<table class="deep-tbl"><tbody>${s.rows.map(([k,...rest])=>`<tr><td>${k}</td><td>${rest.join(' ')}</td></tr>`).join('')}</tbody></table>`;
  return`<div class="obj-sec-h">${s.h}</div>${tbl}`;
}

function _deepDetail(idx){
  const sr=document.getElementById('deep-search-row');
  if(sr)sr.style.display='none';
  document.getElementById('deep-filters').innerHTML='';
  const o=DEEPDIVE[idx];
  const dom=DOMS.find(d=>d.id===o.domain);
  const prev=idx>0?DEEPDIVE[idx-1]:null;
  const next=idx<DEEPDIVE.length-1?DEEPDIVE[idx+1]:null;
  const navBtns=()=>`<div class="deep-nav">
    <button class="btn btn-gh" onclick="deepSel=null;window.location.hash=''">&#8592; All Objectives</button>
    <div class="deep-nav-right">
      ${prev?`<button class="btn btn-gh" onclick="window.location.hash='${idx-1}'">&#8592; OBJ ${prev.obj}</button>`:''}
      ${next?`<button class="btn btn-ac" onclick="window.location.hash='${idx+1}'">OBJ ${next.obj} &#8594;</button>`:''}
    </div>
  </div>`;
  document.getElementById('deep-area').innerHTML=
    navBtns()+
    `<div class="obj-card">
      <div class="obj-header">
        <span class="obj-num">OBJ ${o.obj}</span>
        <span class="obj-title">${o.title}</span>
        <span class="tag tag-${o.domain}" style="margin-left:auto;">${dom?dom.short:''}</span>
      </div>
      <div class="obj-body">${o.sections.map(_buildSecHTML).join('')}</div>
    </div>`+
    navBtns();
}

// ─────────────────────────────────────────────────────────
// PROGRESS
// ─────────────────────────────────────────────────────────
function renderProg(){
  const tot=P.r+P.w;
  const pct=tot?Math.round(P.r/tot*100):0;
  const qpct=P.qt?Math.round(P.qr/P.qt*100):null;
  document.getElementById('pg-tot').textContent=tot;
  document.getElementById('pg-pct').textContent=tot?pct+'%':'—';
  document.getElementById('pg-qsc').textContent=qpct!==null?qpct+'%':'—';
  document.getElementById('pg-str').textContent=P.str;
  document.getElementById('pg-doms').innerHTML=DOMS.filter(d=>d.id!=='all').map(d=>{
    const s=P.bd[d.id]||{r:0,w:0};
    const t=s.r+s.w;
    const p=t?Math.round(s.r/t*100):0;
    const col=p>=80?'var(--gn)':p>=60?'var(--am)':t>0?'var(--rd)':'var(--tx3)';
    return `<div class="dpi"><div class="dph"><div class="dpn">${d.label}</div><div class="dpp" style="color:${col}">${t?p+'%':'&mdash;'}</div></div><div class="dpbar"><div class="dpfill" style="width:${p}%;background:${col}"></div></div><div class="dpst">${s.r} correct &bull; ${s.w} wrong &bull; ${t} total</div></div>`;
  }).join('');
}
function resetAll(){
  if(confirm('Reset ALL progress? This cannot be undone.')){
    P={r:0,w:0,qr:0,qt:0,str:0,bd:{}};sp();renderProg();updateSB();
  }
}

// ─────────────────────────────────────────────────────────
// SIDEBAR + HOME
// ─────────────────────────────────────────────────────────
function updateSB(){
  const tot=P.r+P.w;
  const pct=tot?Math.round(P.r/tot*100):0;
  document.getElementById('sb-fill').style.width=pct+'%';
  document.getElementById('sb-stat').textContent=tot?pct+'% \u2022 '+tot+' cards':'0 cards studied';
}
function updateHome(){
  const tot=P.r+P.w;
  const pct=tot?Math.round(P.r/tot*100):0;
  const qpct=P.qt?Math.round(P.qr/P.qt*100):null;
  document.getElementById('h-tot').textContent=tot;
  document.getElementById('h-pct').textContent=tot?pct+'%':'—';
  document.getElementById('h-qz').textContent=qpct!==null?qpct+'%':'—';
  document.getElementById('h-str').textContent=P.str;
}

// ─────────────────────────────────────────────────────────
// KEYBOARD
// ─────────────────────────────────────────────────────────
document.addEventListener('keydown',e=>{
  if(page==='fc'){
    if(e.key==='ArrowRight')fcNext();
    if(e.key==='ArrowLeft')fcPrev();
    if(e.key===' '){e.preventDefault();flipCard();}
    if(e.key==='1')mark(true);
    if(e.key==='0')mark(false);
  }
  if(page==='qz'&&qzAns&&(e.key==='ArrowRight'||e.key==='Enter'))nextQZ();
  if(page==='ports'&&drillCards.length){
    if(e.key===' '){e.preventDefault();togglePort();}
    if(e.key==='1')dRight();
    if(e.key==='0')dWrong();
  }
});

// BOOT — each HTML page calls updateSB(); initNav(); and its own init after this script loads
