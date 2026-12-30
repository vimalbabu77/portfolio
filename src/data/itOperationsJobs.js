export const itOpsCompanies = {
    'one-com': {
        company: 'group.ONE / one.com',
        role: 'Internal IT Administrator & SPOC',
        period: 'Sep 2023 – Dec 2026',
        location: 'Dubai, UAE',
        logo: 'images/onecom_logo.jpg',
        primaryScope: 'Primary SPOC for ~70 internal users in the Dubai office, managing L1/L2 ServiceNow & Zendesk incidents, Microsoft 365 & Active Directory governance, Intune/SCCM/Azure Admin/RDP endpoint lifecycle, Snipe-IT CMDB tracking, KEDB documentation, and Copenhagen engineering interoperability.',
        jobs: [
            {
                title: 'L1/L2 Support for Dubai users',
                refId: 'OPS-ONE-01',
                priority: 'P1/P2 · SLA / SLO',
                tools: ['ServiceNow', 'Zendesk', 'Microsoft 365', 'Active Directory', 'Intune / SCCM', 'Azure Admin / RDP', 'Snipe-IT / CMDB', 'KEDB'],
                imageUrl: 'images/it-ops/one-com-office-placeholder.svg',
                imageAlt: 'group.ONE / one.com Dubai office workspace',
                imageCaption: 'group.ONE / one.com Dubai office workspace & IT support environment',
                bullets: [
                    'Primary SPOC for ~70 internal users at group.ONE / one.com, classifying, prioritizing, resolving, and escalating L1/L2 software, access, email, and hardware incidents within SLAs/SLOs.',
                    'Logged and tracked tickets in ServiceNow and Zendesk from creation to closure with diagnostic notes and verification.',
                    'Administered Microsoft 365, Active Directory accounts/permissions, LAN/Wi-Fi, and VPN/remote access under security and data-protection policies.',
                    'Staged, deployed, and maintained Windows 10/11, macOS, and Linux endpoints via Intune, SCCM, Azure Admin, and RDP.',
                    'Monitored hardware/OS efficiency and availability alerts; liaised with Copenhagen engineers on interoperability and KEDB root-cause notes.',
                    'Enforced change management, maintained CMDB/Snipe-IT assets, and documented test and maintenance procedures.'
                ]
            },
            {
                title: 'Office Firewall Replacement & Fortinet Network Migration (Dubai Office)',
                refId: 'NET-ONE-02',
                priority: 'P1 · Infrastructure Migration',
                tools: ['FortiGate', 'FortiSwitch PoE', 'G1 WiFi & Ethernet', 'Structured Cabling', 'VPN / Central Printing'],
                imageUrl: 'images/it-ops/one-com/one-job-1-main.jpg',
                imageAlt: 'Dubai office Fortinet firewall and FortiSwitch network rack migration',
                imageCaption: 'FortiGate dual firewalls & FortiSwitch PoE rack migration (Dubai Office)',
                gallery: [
                    {
                        url: 'images/it-ops/one-com/one-job-1-thumb-1.jpeg',
                        alt: 'Fortinet network rack and patch panel cabling view 1'
                    },
                    {
                        url: 'images/it-ops/one-com/one-job-1-thumb-2.jpeg',
                        alt: 'FortiSwitch SW POE-1 and structured cabling view 2'
                    },
                    {
                        url: 'images/it-ops/one-com/one-job-1-thumb-3.jpeg',
                        alt: 'Dual FortiGate firewall installation view 3'
                    },
                    {
                        url: 'images/it-ops/one-com/one-job-1-thumb-4.jpeg',
                        alt: 'Patch panel labeling and rack cleanup view 4'
                    },
                    {
                        url: 'images/it-ops/one-com/one-job-1-thumb-5.jpeg',
                        alt: 'Post-migration rack verification view 5'
                    }
                ],
                bullets: [
                    'Executed the off-hours, hands-on replacement of the Dubai office’s legacy firewall and network infrastructure with new Fortinet hardware (dual FortiGate firewalls and FortiSwitch PoE/access switches labeled SW POE-1), coordinating directly with Copenhagen IT engineers (including Tobias Kritten).',
                    'Reorganized and consolidated structured cabling across the patch panels and rack—clearing loose cabling, labeling ports, and documenting before/after rack states to ensure clean airflow and maintainability.',
                    'Enabled deployment of authenticated G1 WiFi and Ethernet across the office through the upgraded Fortinet stack.',
                    'Established the foundation for VPN-dependent enterprise services, including Central Printing and the Access Control System.',
                    'Streamlined network access control and change management by transitioning the office infrastructure to centralized management.',
                    'Delivered post-migration verification and handover documentation to align local site operations with Copenhagen IT engineering standards.'
                ]
            },
            {
                title: 'Meeting Room AV & Teams Rooms Deployment (Logitech MeetUp, Tap & Room Schedulers)',
                refId: 'AV-ONE-03',
                priority: 'P1 · Workplace AV',
                tools: ['Microsoft Teams Rooms', 'Logitech MeetUp', 'Logitech Tap', 'Lenovo Core', 'Room Schedulers', 'Samsung Displays'],
                imageUrl: 'images/it-ops/one-com/job-3/one-job-3-main.jpeg',
                imageAlt: 'Microsoft Teams Rooms and Logitech MeetUp meeting room deployment in Dubai office',
                imageCaption: 'Logitech MeetUp, Tap & Microsoft Teams Rooms deployment (Dubai Office)',
                gallery: [
                    {
                        url: 'images/it-ops/one-com/job-3/one-job-3-thumb-1.jpeg',
                        alt: 'Microsoft Teams Rooms hardware staging and cabling view 1'
                    },
                    {
                        url: 'images/it-ops/one-com/job-3/one-job-3-thumb-2.jpeg',
                        alt: 'Logitech MeetUp and Samsung display installation view 2'
                    },
                    {
                        url: 'images/it-ops/one-com/job-3/one-job-3-thumb-3.jpeg',
                        alt: 'Logitech Tap touch controller setup view 3'
                    },
                    {
                        url: 'images/it-ops/one-com/job-3/one-job-3-thumb-4.jpeg',
                        alt: 'Glass-partition room scheduling panel Mars / Earth view 4'
                    },
                    {
                        url: 'images/it-ops/one-com/job-3/one-job-3-thumb-5.jpeg',
                        alt: 'Completed meeting room AV and scheduler commissioning view 5'
                    }
                ],
                bullets: [
                    'Staged, cabled, and commissioned Microsoft Teams Rooms hardware bundles in the Dubai office—pairing Lenovo Core compute units, Logitech MeetUp all-in-one conference cameras/audio bars, mounts, USB/power adapters, and connection diagrams before rack/table integration.',
                    'Mounted and aligned Logitech MeetUp cameras above wall-mounted Samsung room displays (including Meeting Room Earth), verifying framing, audio/video routing, and one-touch meeting controls.',
                    'Configured and deployed in-room Logitech Tap touch controllers for Microsoft Teams Rooms, validating meeting join flows, QR room pairing, calendar sync, and wired/wireless presentation readiness.',
                    'Installed and mounted exterior glass-partition room scheduling panels (including Dubai - Meeting room Mars and Dubai - Meeting room Earth) with live occupancy indicators, QR reservation codes, and upcoming booking views.',
                    'Managed physical cable routing, under-table/wall hardware staging, and on-site troubleshooting with keyboard/mouse diagnostics and power verification during live room cutovers.',
                    'Coordinated hardware readiness, naming conventions, and post-install sign-off with Copenhagen IT engineering standards.'
                ]
            },
            {
                title: 'IT Infrastructure & Network Topology Documentation',
                refId: 'DOC-ONE-04',
                priority: 'P2 · Architecture & Docs',
                tools: ['Network Topology', 'WAN / Firewalls / Switches', 'Port Mapping', 'Audit-Ready Docs'],
                imageUrl: 'images/it-ops/one-com/job-4/topology-diagram.webp',
                imageAlt: 'Sanitized IT infrastructure and network topology reference diagram',
                imageCaption: 'Before-and-after office network topology & port-level reference diagram',
                note: 'Note: Because of confidentiality, the diagram shown here is not the actual diagram I created.',
                bullets: [
                    'Created clear before-and-after network topology diagrams to visualize office infrastructure upgrades from legacy hardware to a modernized, redundant firewall and switching architecture.',
                    'Mapped physical and logical connections across WAN uplinks, high-availability firewalls, core/access switches, out-of-band management devices, and structured cabling pathways.',
                    'Documented end-to-end connectivity for key office endpoints, including wireless access points, conference room AV/scheduling systems, IP telephony, network printers, access control hardware, local servers, and user workstations.',
                    'Standardized port-level and device-layer visual references using color-coded cabling indicators to accelerate remote troubleshooting, hardware cutovers, and cross-team coordination.',
                    'Delivered sanitized, audit-ready documentation aligned with central IT engineering standards to simplify onboarding, maintenance, and future capacity planning.'
                ]
            }
        ]
    },
    globaltt: {
        company: 'GlobalTT / ESOFTSAT DMCC',
        role: 'IT Support & Web Developer',
        period: 'Jan 2019 – Aug 2023',
        location: 'Dubai, UAE',
        logo: 'images/GTT.png',
        primaryScope: 'Delivered remote and on-site network & OS diagnostics, Microsoft 365/email support, Active Directory access governance, operational runbooks, and live exhibition IT operations across GITEX, CABSAT, DIHAD, and Abu Dhabi Boat Show.',
        jobs: [
            {
                title: 'Distributed Network & OS Diagnostics',
                refId: 'INC-GTT-1108',
                priority: 'P2 · SLA 4h',
                tools: ['Windows / macOS / Linux', 'Microsoft 365', 'Active Directory'],
                imageUrl: 'images/it-ops/placeholder-network.svg',
                imageAlt: 'Distributed network and OS diagnostics',
                imageCaption: 'Remote & on-site network, OS, and M365 fault isolation',
                summary: 'Performed remote and on-site fault isolation for network connectivity, OS configuration, Microsoft 365/email delivery, and Active Directory permission alignment across distributed teams.',
                outcome: 'Restored workstation and mail connectivity rapidly while maintaining cross-team access governance.'
            },
            {
                title: 'Exhibition Live IT Operations',
                refId: 'EVT-GTT-2204',
                priority: 'P1 · Live Event',
                tools: ['On-site LAN / Wi-Fi', 'AV & Demo Systems', 'Live Support'],
                imageUrl: 'images/it-ops/placeholder-endpoints.svg',
                imageAlt: 'Exhibition live IT operations',
                imageCaption: 'GITEX, CABSAT, DIHAD & Abu Dhabi Boat Show live IT setup',
                summary: 'Planned and executed high-availability on-site IT setups, demo network links, and real-time troubleshooting for GITEX, CABSAT, DIHAD, and Abu Dhabi Boat Show.',
                outcome: 'Maintained uninterrupted booth connectivity and demo uptime throughout multi-day international exhibitions.'
            },
            {
                title: 'Runbooks & Integration Standards',
                refId: 'DOC-GTT-3051',
                priority: 'Standard · Ops',
                tools: ['Runbooks', 'Vendor Escalation', 'Onboarding Checklists'],
                imageUrl: 'images/it-ops/placeholder-servicedesk.svg',
                imageAlt: 'Runbooks and integration standards',
                imageCaption: 'Operational runbooks, onboarding checklists & vendor escalation logs',
                summary: 'Authored step-by-step end-user troubleshooting guides, staff onboarding checklists, system integration standards, and vendor escalation logs.',
                outcome: 'Standardized recurring support procedures and shortened resolution time for common operational issues.'
            }
        ]
    },
    awawdeh: {
        company: 'Awawdeh Auto Spare Parts',
        role: 'IT Coordinator & Web Developer',
        period: 'Apr 2018 – Jan 2019',
        location: 'Sharjah, UAE',
        logo: 'images/awawdeh.jpg',
        primaryScope: 'Maintained local IT infrastructure, ERP application backup servers, office security systems, LAN/Wi-Fi connectivity, and rapid hardware/software fault resolution for automotive spare parts operations.',
        jobs: [
            {
                title: 'ERP Backup Server & Local Infra Care',
                refId: 'INF-AWD-1024',
                priority: 'P1 · Business Critical',
                tools: ['ERP Backups', 'LAN / Wi-Fi', 'Security Systems'],
                imageUrl: 'images/it-ops/placeholder-server.svg',
                imageAlt: 'ERP backup server and local infrastructure',
                imageCaption: 'ERP backup server maintenance & office LAN/Wi-Fi infrastructure',
                summary: 'Monitored and maintained ERP application backup servers, local network switching, office Wi-Fi coverage, and physical security hardware.',
                outcome: 'Preserved daily ERP data integrity and reliable connectivity across sales counters and back-office teams.'
            },
            {
                title: 'Hardware/Software Fault Triage',
                refId: 'INC-AWD-1189',
                priority: 'P2 · Same-Day',
                tools: ['Workstations', 'POS / Counter Systems', 'System Analysis'],
                imageUrl: 'images/it-ops/placeholder-servicedesk.svg',
                imageAlt: 'Hardware and software fault triage',
                imageCaption: 'Counter workstation & business application fault resolution',
                summary: 'Tracked and resolved counter/office workstation hardware faults, peripheral issues, and business application inquiries with basic root-cause analysis.',
                outcome: 'Minimized counter downtime and kept daily order processing running smoothly.'
            }
        ]
    },
    pkdas: {
        company: 'Nehru Group / PK DAS Institute of Medical Science',
        role: 'System Analyst (Software & Hardware)',
        period: 'Aug 2015 – Oct 2016',
        location: 'Palakkad, India',
        logo: 'images/PKDIMS.jpg',
        primaryScope: 'Managed technical operations for core Hospital Management Systems (HMS), patient portals, Windows Server infrastructure, routine data backups, user credentials, CCTV/telephony support, and staff training.',
        jobs: [
            {
                title: 'HMS & Patient Portal Operations',
                refId: 'SYS-PKD-1012',
                priority: 'P1 · Clinical Ops',
                tools: ['HMS', 'Patient Portal', 'Windows Server', 'Backups'],
                imageUrl: 'images/it-ops/placeholder-server.svg',
                imageAlt: 'HMS and patient portal server operations',
                imageCaption: 'Hospital Management System, Windows Server & routine backups',
                summary: 'Maintained Windows Server stability, OS configurations, user credentials, access permissions, and routine data backup verification for HMS and patient portal services.',
                outcome: 'Ensured uninterrupted clinical and administrative system availability across hospital departments.'
            },
            {
                title: 'Campus Hardware, AV & Staff Training',
                refId: 'SUP-PKD-2045',
                priority: 'P2 · Campus Support',
                tools: ['Desktops & Printers', 'CCTV & Telephony', 'Staff Onboarding'],
                imageUrl: 'images/it-ops/placeholder-endpoints.svg',
                imageAlt: 'Campus hardware, AV and staff training',
                imageCaption: 'Desktop, printer, CCTV, telephony & staff onboarding sessions',
                summary: 'Provided first-line desktop, printer, network, CCTV, and telephone system support alongside hands-on employee training on software platforms and workplace procedures.',
                outcome: 'Improved staff self-sufficiency and kept campus hardware and communication lines operational.'
            }
        ]
    }
};
