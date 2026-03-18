// ─────────────────────────────────────────────────────────────
// IntoAEC Unified Communication Module – Mock Data
// Based on actual IntoAEC product scope:
// Task Management · Project Scheduling · Time Tracking · Estimates
// Invoice & Payment · Procurement · BoQ · 2D Takeoff
// Lead Manager · Proposals · Questionnaires · Team Management
// ─────────────────────────────────────────────────────────────

export type UserRole =
    | "Architect"
    | "Civil Engineer"
    | "Structural Engineer"
    | "MEP Engineer"
    | "Project Manager"
    | "Site Supervisor"
    | "Procurement Officer"
    | "Finance & Billing Lead"
    | "BIM Coordinator"
    | "Business Development";

export interface User {
    id: string;
    name: string;
    initials: string;
    role: UserRole;
    avatarColor: string;
    isOnline: boolean;
    lastSeen?: string;
}

export type RoomType = "dm" | "warroom" | "external";

export interface Room {
    id: string;
    type: RoomType;
    name: string;
    description?: string;
    memberIds: string[];
    unreadCount: number;
    lastMessage: string;
    lastMessageTime: string;
    vendorCompany?: string;
    vendorContact?: string;
}

export type MessageType = "text" | "image" | "pdf" | "system";

export interface Reaction {
    emoji: string;
    count: number;
    reactedByMe: boolean;
}

export interface Message {
    id: string;
    roomId: string;
    senderId: string;
    type: MessageType;
    content: string;
    imageUrl?: string;
    imageCaption?: string;
    fileName?: string;
    fileSize?: string;
    timestamp: string;
    readBy: string[];
    reactions: Reaction[];
}

// ──────── USERS ────────

export const USERS: User[] = [
    {
        id: "me",
        name: "Arjun Mehta",
        initials: "AM",
        role: "Project Manager",
        avatarColor: "#3b82f6",
        isOnline: true,
    },
    {
        id: "u2",
        name: "Priya Sharma",
        initials: "PS",
        role: "Architect",
        avatarColor: "#8b5cf6",
        isOnline: true,
    },
    {
        id: "u3",
        name: "Rohan Nair",
        initials: "RN",
        role: "MEP Engineer",
        avatarColor: "#f59e0b",
        isOnline: false,
        lastSeen: "2 hours ago",
    },
    {
        id: "u4",
        name: "Kavya Reddy",
        initials: "KR",
        role: "Finance & Billing Lead",
        avatarColor: "#10b981",
        isOnline: true,
    },
    {
        id: "u5",
        name: "Suresh Patel",
        initials: "SP",
        role: "Civil Engineer",
        avatarColor: "#ef4444",
        isOnline: false,
        lastSeen: "30 min ago",
    },
    {
        id: "u6",
        name: "Divya Iyer",
        initials: "DI",
        role: "BIM Coordinator",
        avatarColor: "#ec4899",
        isOnline: true,
    },
    {
        id: "u7",
        name: "Karan Singh",
        initials: "KS",
        role: "Procurement Officer",
        avatarColor: "#14b8a6",
        isOnline: true,
    },
    {
        id: "u8",
        name: "Meera Joshi",
        initials: "MJ",
        role: "Business Development",
        avatarColor: "#f97316",
        isOnline: false,
        lastSeen: "1 day ago",
    },
];

// ──────── ROOMS ────────

export const ROOMS: Room[] = [
    // ── Direct Messages ──
    {
        id: "dm-priya",
        type: "dm",
        name: "Priya Sharma",
        memberIds: ["me", "u2"],
        unreadCount: 2,
        lastMessage: "The client approved the revised proposal on IntoAEC!",
        lastMessageTime: "10:42 AM",
        description: "Direct message with Priya Sharma – Architect",
    },
    {
        id: "dm-kavya",
        type: "dm",
        name: "Kavya Reddy",
        memberIds: ["me", "u4"],
        unreadCount: 0,
        lastMessage: "Invoice #INV-0047 sent to client via the platform",
        lastMessageTime: "Yesterday",
        description: "Direct message with Kavya Reddy – Finance & Billing Lead",
    },
    {
        id: "dm-karan",
        type: "dm",
        name: "Karan Singh",
        memberIds: ["me", "u7"],
        unreadCount: 1,
        lastMessage: "Vendor comparison on IntoAEC Procurement is ready",
        lastMessageTime: "09:15 AM",
        description: "Direct message with Karan Singh – Procurement Officer",
    },

    // ── War Rooms (Group Channels) ──
    {
        id: "wr-estimate-review",
        type: "warroom",
        name: "estimate-review-q2",
        description:
            "Q2 estimate & proposal review channel — AI-generated estimates, scope adjustments, and client approval workflows on IntoAEC",
        memberIds: ["me", "u2", "u4", "u5"],
        unreadCount: 5,
        lastMessage: "AI estimate for Tower B revised — ₹2.4 Cr scope",
        lastMessageTime: "11:03 AM",
    },
    {
        id: "wr-boq-procurement",
        type: "warroom",
        name: "boq-procurement-block-a",
        description:
            "BoQ finalization and procurement coordination for Block A — managing material libraries, vendor RFQs, and purchase orders through IntoAEC",
        memberIds: ["me", "u5", "u6", "u7"],
        unreadCount: 3,
        lastMessage: "2D Takeoff complete — concrete qty updated in BoQ",
        lastMessageTime: "10:22 AM",
    },
    {
        id: "wr-scheduling",
        type: "warroom",
        name: "project-scheduling-ops",
        description:
            "Live project scheduling and time tracking hub — milestones, task assignments, and real-time Gantt updates via IntoAEC Scheduling",
        memberIds: ["me", "u2", "u3", "u5", "u6"],
        unreadCount: 0,
        lastMessage: "Milestone M3 marked complete on IntoAEC dashboard",
        lastMessageTime: "Mon",
    },

    // ── External / Vendor Chats ──
    {
        id: "ext-construct",
        type: "external",
        name: "BuildRight Contractors",
        vendorCompany: "BuildRight Contractors Pvt. Ltd.",
        vendorContact: "Ramesh Agarwal",
        description:
            "Vendor channel for BuildRight — concrete supply RFQ, purchase orders, and delivery confirmations managed via IntoAEC Procurement",
        memberIds: ["me", "u5", "u7"],
        unreadCount: 2,
        lastMessage: "PO-0082 accepted — M40 concrete delivery Friday",
        lastMessageTime: "09:50 AM",
    },
    {
        id: "ext-steelco",
        type: "external",
        name: "SteelWorks Industries",
        vendorCompany: "SteelWorks Metal Industries",
        vendorContact: "Anita Desai",
        description:
            "Steel procurement channel — TMT rebar, structural sections, and invoice reconciliation via IntoAEC Invoice & Payment",
        memberIds: ["me", "u7"],
        unreadCount: 0,
        lastMessage: "Invoice #SW-441 matched to PO — payment queued",
        lastMessageTime: "Fri",
    },
];

// ──────── MESSAGES ────────

const now = new Date();
const t = (minutesAgo: number) =>
    new Date(now.getTime() - minutesAgo * 60000).toISOString();

export const MESSAGES: Record<string, Message[]> = {

    // ── DM: Priya Sharma (Architect) ──
    // Context: Discussing AI-generated proposal on IntoAEC
    "dm-priya": [
        {
            id: "m1",
            roomId: "dm-priya",
            senderId: "u2",
            type: "text",
            content:
                "Arjun, just finished the IntoAEC AI Proposal for the Whitefield Residences project. The AI auto-populated scope sections from our previous questionnaire data — saved at least 4 hours!",
            timestamp: t(90),
            readBy: ["me", "u2"],
            reactions: [{ emoji: "🔥", count: 2, reactedByMe: true }],
        },
        {
            id: "m2",
            roomId: "dm-priya",
            senderId: "me",
            type: "text",
            content:
                "That's great! Did it pull in the right fee structure from our last similar project? I want to make sure the Estimate lines up before we send it to the client.",
            timestamp: t(85),
            readBy: ["me", "u2"],
            reactions: [],
        },
        {
            id: "m3",
            roomId: "dm-priya",
            senderId: "u2",
            type: "text",
            content:
                "Yes — it used our saved IntoAEC Estimate template (Residential > Type B). I've adjusted the 2D Takeoff quantities too. Check the PDF I'm attaching.",
            timestamp: t(80),
            readBy: ["me", "u2"],
            reactions: [],
        },
        {
            id: "m4",
            roomId: "dm-priya",
            senderId: "u2",
            type: "pdf",
            content: "Sharing the AI-generated proposal draft",
            fileName: "Whitefield_Residences_Proposal_v2.pdf",
            fileSize: "3.8 MB",
            timestamp: t(78),
            readBy: ["me", "u2"],
            reactions: [],
        },
        {
            id: "m5",
            roomId: "dm-priya",
            senderId: "me",
            type: "text",
            content:
                "Reviewed it — looks solid. The IntoAEC Revenue Dashboard will auto-track this once the client accepts. Should we send the questionnaire link first or go straight to the proposal?",
            timestamp: t(60),
            readBy: ["me", "u2"],
            reactions: [],
        },
        {
            id: "m6",
            roomId: "dm-priya",
            senderId: "system",
            type: "system",
            content:
                "🤖 AI Summary: Priya shared AI-generated proposal for Whitefield Residences (v2, ₹ fee structure from saved Estimate template). Arjun reviewed — proposal approved for client send. Questionnaire flow to be decided.",
            timestamp: t(60),
            readBy: [],
            reactions: [],
        },
        {
            id: "m7",
            roomId: "dm-priya",
            senderId: "u2",
            type: "text",
            content: "The client approved the revised proposal on IntoAEC! 🎉 Moving to task setup now.",
            timestamp: t(18),
            readBy: ["u2"],
            reactions: [],
        },
    ],

    // ── DM: Kavya Reddy (Finance & Billing Lead) ──
    // Context: Invoice & Payment workflow on IntoAEC
    "dm-kavya": [
        {
            id: "k1",
            roomId: "dm-kavya",
            senderId: "me",
            type: "text",
            content:
                "Kavya, the client at Prestige Heights approved the Phase 2 estimate. Can you convert it to an invoice on IntoAEC and set up the milestone payment schedule?",
            timestamp: t(300),
            readBy: ["me", "u4"],
            reactions: [],
        },
        {
            id: "k2",
            roomId: "dm-kavya",
            senderId: "u4",
            type: "text",
            content:
                "On it! I've converted Estimate #EST-2024-088 to Invoice #INV-0047 on IntoAEC. Split payments: 40% upfront, 30% at slab, 30% at handover. Sending to client via Stripe now.",
            timestamp: t(285),
            readBy: ["me", "u4"],
            reactions: [{ emoji: "👍", count: 1, reactedByMe: false }],
        },
        {
            id: "k3",
            roomId: "dm-kavya",
            senderId: "u4",
            type: "pdf",
            content: "Invoice draft for review",
            fileName: "INV-0047_PrestigeHeights_Phase2.pdf",
            fileSize: "1.4 MB",
            timestamp: t(280),
            readBy: ["me", "u4"],
            reactions: [],
        },
        {
            id: "k4",
            roomId: "dm-kavya",
            senderId: "me",
            type: "text",
            content:
                "Perfect. The Revenue Dashboard should auto-update once the first payment clears. Let me know if the IntoAEC Stripe link goes through fine.",
            timestamp: t(270),
            readBy: ["me", "u4"],
            reactions: [],
        },
        {
            id: "k5",
            roomId: "dm-kavya",
            senderId: "u4",
            type: "text",
            content: "Invoice #INV-0047 sent to client via the platform. Payment link active — tracking on the IntoAEC Revenue Dashboard.",
            timestamp: t(60 * 24),
            readBy: ["me", "u4"],
            reactions: [],
        },
    ],

    // ── DM: Karan Singh (Procurement Officer) ──
    // Context: Procurement & Vendor evaluation
    "dm-karan": [
        {
            id: "ks1",
            roomId: "dm-karan",
            senderId: "u7",
            type: "text",
            content:
                "Arjun, I've shortlisted 3 vendors for Block A concrete supply on IntoAEC Procurement. Evaluated on cost, quality score, and on-time delivery history. BuildRight came up top.",
            timestamp: t(200),
            readBy: ["me", "u7"],
            reactions: [],
        },
        {
            id: "ks2",
            roomId: "dm-karan",
            senderId: "me",
            type: "text",
            content:
                "Good. Does the IntoAEC BoQ for Block A match BuildRight's unit rates? I want to avoid variance at the procurement stage.",
            timestamp: t(190),
            readBy: ["me", "u7"],
            reactions: [],
        },
        {
            id: "ks3",
            roomId: "dm-karan",
            senderId: "u7",
            type: "pdf",
            content: "Vendor comparison report from IntoAEC Procurement module",
            fileName: "BlockA_VendorComparison_Procurement.pdf",
            fileSize: "2.1 MB",
            timestamp: t(185),
            readBy: ["me", "u7"],
            reactions: [],
        },
        {
            id: "ks4",
            roomId: "dm-karan",
            senderId: "u7",
            type: "text",
            content:
                "BoQ rates are within 2% of BuildRight's quote — well within tolerance. I'll raise the PO on IntoAEC once you approve.",
            timestamp: t(180),
            readBy: ["me", "u7"],
            reactions: [{ emoji: "✅", count: 1, reactedByMe: true }],
        },
        {
            id: "ks5",
            roomId: "dm-karan",
            senderId: "u7",
            type: "text",
            content: "Vendor comparison on IntoAEC Procurement is ready — awaiting PO approval.",
            timestamp: t(45),
            readBy: ["u7"],
            reactions: [],
        },
    ],

    // ── War Room: estimate-review-q2 ──
    // Context: AI Estimates, Proposals, Questionnaires
    "wr-estimate-review": [
        {
            id: "er1",
            roomId: "wr-estimate-review",
            senderId: "u2",
            type: "text",
            content:
                "Team — Q2 estimate review is open. I've used IntoAEC's AI Estimate to generate baseline figures for Tower B using our saved template library. Starting at ₹2.2 Cr before scope adjustments.",
            timestamp: t(180),
            readBy: ["me", "u2", "u4", "u5"],
            reactions: [{ emoji: "📊", count: 3, reactedByMe: true }],
        },
        {
            id: "er2",
            roomId: "wr-estimate-review",
            senderId: "u5",
            type: "text",
            content:
                "Civil scope has changed — we've added a basement retaining wall. I updated the IntoAEC BoQ with the revised concrete volumes from the 2D Takeoff. That adds roughly ₹18 lakh.",
            timestamp: t(165),
            readBy: ["me", "u2", "u4", "u5"],
            reactions: [],
        },
        {
            id: "er3",
            roomId: "wr-estimate-review",
            senderId: "u4",
            type: "text",
            content:
                "Noted. I'm updating the Estimate on IntoAEC now — revised total will be ₹2.4 Cr. I'll prepare the Invoice schedule: 40-30-30 milestone split. Client payment linked to Stripe.",
            timestamp: t(150),
            readBy: ["me", "u2", "u4", "u5"],
            reactions: [],
        },
        {
            id: "er4",
            roomId: "wr-estimate-review",
            senderId: "u2",
            type: "pdf",
            content: "AI-generated estimate document for Tower B — Revision 2",
            fileName: "TowerB_Estimate_Rev2_IntoAEC.pdf",
            fileSize: "5.3 MB",
            timestamp: t(140),
            readBy: ["me", "u4", "u5"],
            reactions: [{ emoji: "👍", count: 2, reactedByMe: false }],
        },
        {
            id: "er5",
            roomId: "wr-estimate-review",
            senderId: "me",
            type: "text",
            content:
                "Good work team. Once the estimate is locked on IntoAEC, generate the client Questionnaire to confirm final scope before we send the Proposal.",
            timestamp: t(120),
            readBy: ["me", "u2", "u4", "u5"],
            reactions: [],
        },
        {
            id: "er6",
            roomId: "wr-estimate-review",
            senderId: "system",
            type: "system",
            content:
                "🤖 AI Summary: Tower B estimate revised to ₹2.4 Cr (added basement retaining wall scope via 2D Takeoff). Invoice milestone split set at 40-30-30. Client Questionnaire to be sent before Proposal dispatch.",
            timestamp: t(120),
            readBy: [],
            reactions: [],
        },
        {
            id: "er7",
            roomId: "wr-estimate-review",
            senderId: "u4",
            type: "text",
            content:
                "Questionnaire link generated and sent to the client via IntoAEC. Tracking response in the Lead Manager.",
            timestamp: t(90),
            readBy: ["me", "u2", "u4", "u5"],
            reactions: [{ emoji: "🚀", count: 2, reactedByMe: false }],
        },
        {
            id: "er8",
            roomId: "wr-estimate-review",
            senderId: "u2",
            type: "text",
            content: "AI estimate for Tower B revised — ₹2.4 Cr scope locked. Proposal going out today.",
            timestamp: t(57),
            readBy: ["u5"],
            reactions: [],
        },
    ],

    // ── War Room: boq-procurement-block-a ──
    // Context: BoQ, 2D Takeoff, Procurement
    "wr-boq-procurement": [
        {
            id: "bp1",
            roomId: "wr-boq-procurement",
            senderId: "u6",
            type: "text",
            content:
                "2D Takeoff for Block A Ground Floor is complete on IntoAEC. Concrete: 320 m³, Formwork: 1,840 m². All quantities pushed directly to the BoQ — zero manual entry.",
            timestamp: t(150),
            readBy: ["me", "u5", "u6", "u7"],
            reactions: [{ emoji: "⚡", count: 3, reactedByMe: true }],
        },
        {
            id: "bp2",
            roomId: "wr-boq-procurement",
            senderId: "u5",
            type: "text",
            content:
                "Good. I've cross-checked the IntoAEC BoQ against structural drawings — quantities look accurate. Adding 5% wastage factor for concrete in the BoQ Library now.",
            timestamp: t(140),
            readBy: ["me", "u5", "u6", "u7"],
            reactions: [],
        },
        {
            id: "bp3",
            roomId: "wr-boq-procurement",
            senderId: "u7",
            type: "text",
            content:
                "I've raised RFQs to 4 concrete vendors via IntoAEC Procurement. Responses due by Thursday. BuildRight and ReadyMix are already on our approved vendor list.",
            timestamp: t(130),
            readBy: ["me", "u5", "u6", "u7"],
            reactions: [],
        },
        {
            id: "bp4",
            roomId: "wr-boq-procurement",
            senderId: "u6",
            type: "image",
            content: "2D Takeoff overlay from IntoAEC — Ground Floor slab markups",
            imageUrl:
                "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&h=250&fit=crop&auto=format",
            imageCaption: "2D Takeoff — Block A Ground Floor slab (concrete highlighted)",
            timestamp: t(120),
            readBy: ["me", "u5", "u7"],
            reactions: [{ emoji: "🏗️", count: 2, reactedByMe: false }],
        },
        {
            id: "bp5",
            roomId: "wr-boq-procurement",
            senderId: "me",
            type: "text",
            content:
                "Great precision from the 2D Takeoff tool — this is exactly why we moved off manual Excel BoQs. Karan, once RFQs come in, use IntoAEC Procurement to score and select the best vendor.",
            timestamp: t(110),
            readBy: ["me", "u5", "u6", "u7"],
            reactions: [],
        },
        {
            id: "bp6",
            roomId: "wr-boq-procurement",
            senderId: "system",
            type: "system",
            content:
                "🤖 AI Summary: Block A 2D Takeoff complete (320 m³ concrete, 1,840 m² formwork). BoQ updated in IntoAEC. 4 vendor RFQs raised via Procurement — responses due Thursday. Vendor scoring to follow.",
            timestamp: t(110),
            readBy: [],
            reactions: [],
        },
        {
            id: "bp7",
            roomId: "wr-boq-procurement",
            senderId: "u7",
            type: "text",
            content:
                "BuildRight came in lowest at ₹5,250/m³ with 98% reliability score — recommending them. PO draft created in IntoAEC, needs PM approval.",
            timestamp: t(80),
            readBy: ["me", "u5", "u6"],
            reactions: [{ emoji: "✅", count: 3, reactedByMe: true }],
        },
        {
            id: "bp8",
            roomId: "wr-boq-procurement",
            senderId: "u6",
            type: "text",
            content: "2D Takeoff complete — concrete qty updated in BoQ. Ready for procurement sign-off.",
            timestamp: t(38),
            readBy: ["u6"],
            reactions: [],
        },
    ],

    // ── War Room: project-scheduling-ops ──
    // Context: Project Scheduling, Time Tracking, Task Management, Dashboard
    "wr-scheduling": [
        {
            id: "sc1",
            roomId: "wr-scheduling",
            senderId: "u5",
            type: "text",
            content:
                "Morning update — IntoAEC Project Scheduling shows Milestone M2 (Foundation) is 100% done. M3 (Superstructure) starts Monday. All tasks assigned on IntoAEC Task Board.",
            timestamp: t(60 * 50),
            readBy: ["me", "u2", "u3", "u5", "u6"],
            reactions: [{ emoji: "💪", count: 4, reactedByMe: true }],
        },
        {
            id: "sc2",
            roomId: "wr-scheduling",
            senderId: "u3",
            type: "text",
            content:
                "MEP rough-in tasks have been logged on IntoAEC Time Tracking — 320 man-hours this week. Slightly over plan, mainly due to duct rerouting on Level 3. Updating the Gantt now.",
            timestamp: t(60 * 48),
            readBy: ["me", "u2", "u3", "u5", "u6"],
            reactions: [],
        },
        {
            id: "sc3",
            roomId: "wr-scheduling",
            senderId: "u6",
            type: "text",
            content:
                "BIM model updated on the platform. Clash detections down to 4 from 31 last sprint. The IntoAEC Task Board auto-generated resolution tickets for the remaining clashes.",
            timestamp: t(60 * 46),
            readBy: ["me", "u2", "u3", "u5", "u6"],
            reactions: [{ emoji: "🎯", count: 2, reactedByMe: false }],
        },
        {
            id: "sc4",
            roomId: "wr-scheduling",
            senderId: "me",
            type: "text",
            content:
                "IntoAEC Dashboard shows we're 3 days ahead on finish date — great. Let's protect that buffer. Suresh, please update task completion % for the slab work so the dashboard reflects live progress.",
            timestamp: t(60 * 44),
            readBy: ["me", "u2", "u3", "u5", "u6"],
            reactions: [],
        },
        {
            id: "sc5",
            roomId: "wr-scheduling",
            senderId: "u2",
            type: "image",
            content: "Project schedule screenshot from IntoAEC dashboard",
            imageUrl:
                "https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&h=250&fit=crop&auto=format",
            imageCaption: "IntoAEC Project Schedule — Milestone view (M3 starts Monday)",
            timestamp: t(60 * 42),
            readBy: ["me", "u3", "u5", "u6"],
            reactions: [],
        },
        {
            id: "sc6",
            roomId: "wr-scheduling",
            senderId: "system",
            type: "system",
            content:
                "🤖 AI Summary: M2 complete, M3 starting Monday. MEP time tracking over plan by ~8% due to duct rerouting. BIM clashes: 4 remaining (down from 31). Project is 3 days ahead of schedule per IntoAEC Dashboard.",
            timestamp: t(60 * 42),
            readBy: [],
            reactions: [],
        },
        {
            id: "sc7",
            roomId: "wr-scheduling",
            senderId: "u5",
            type: "text",
            content: "Milestone M3 marked complete on IntoAEC dashboard. Time tracking logged — 2,840 hrs total to date.",
            timestamp: t(60 * 24 * 2),
            readBy: ["me", "u2", "u3", "u5", "u6"],
            reactions: [],
        },
    ],

    // ── External: BuildRight Contractors ──
    // Context: Vendor PO, Concrete supply via IntoAEC Procurement
    "ext-construct": [
        {
            id: "br1",
            roomId: "ext-construct",
            senderId: "u7",
            type: "text",
            content:
                "Hi Ramesh, we've raised PO-0082 via IntoAEC Procurement for 320 m³ of M40 concrete for Block A. Please confirm acceptance so we can sync delivery to our project schedule.",
            timestamp: t(220),
            readBy: ["me", "u5", "u7"],
            reactions: [],
        },
        {
            id: "br2",
            roomId: "ext-construct",
            senderId: "u5",
            type: "text",
            content:
                "Also confirm the unit rate matches IntoAEC BoQ line item #BQ-A-CON-01 (₹5,250/m³). The PO was auto-drafted from our BoQ — any discrepancy will hold up the pour schedule.",
            timestamp: t(200),
            readBy: ["me", "u5", "u7"],
            reactions: [],
        },
        {
            id: "br3",
            roomId: "ext-construct",
            senderId: "u7",
            type: "pdf",
            content: "PO-0082 issued via IntoAEC Procurement",
            fileName: "PO-0082_BuildRight_M40Concrete_320m3.pdf",
            fileSize: "1.3 MB",
            timestamp: t(190),
            readBy: ["me", "u5"],
            reactions: [],
        },
        {
            id: "br4",
            roomId: "ext-construct",
            senderId: "me",
            type: "text",
            content:
                "Once PO is accepted, our IntoAEC Procurement module will auto-schedule the delivery milestone and notify the site team. Invoice reconciliation will be handled in IntoAEC Invoice & Payment.",
            timestamp: t(150),
            readBy: ["me", "u5", "u7"],
            reactions: [],
        },
        {
            id: "br5",
            roomId: "ext-construct",
            senderId: "u7",
            type: "text",
            content: "PO-0082 accepted — M40 concrete delivery Friday confirmed at ₹5,250/m³.",
            timestamp: t(30),
            readBy: ["u7"],
            reactions: [],
        },
    ],

    // ── External: SteelWorks Industries ──
    // Context: Invoice & Payment, Procurement reconciliation
    "ext-steelco": [
        {
            id: "sw1",
            roomId: "ext-steelco",
            senderId: "u7",
            type: "text",
            content:
                "Anita, we need 45MT of Fe500 TMT rebar (12mm, 16mm, 20mm) as per BoQ line BQ-A-STL-03. Rate comparison done via IntoAEC Procurement — SteelWorks scored highest on quality.",
            timestamp: t(60 * 24 * 6),
            readBy: ["me", "u7"],
            reactions: [],
        },
        {
            id: "sw2",
            roomId: "ext-steelco",
            senderId: "u7",
            type: "pdf",
            content: "SteelWorks Invoice for approval",
            fileName: "Invoice_SW-441_Fe500_45MT.pdf",
            fileSize: "0.9 MB",
            timestamp: t(60 * 24 * 5),
            readBy: ["me", "u7"],
            reactions: [],
        },
        {
            id: "sw3",
            roomId: "ext-steelco",
            senderId: "u4",
            type: "text",
            content:
                "Invoice #SW-441 verified against PO on IntoAEC Invoice & Payment — quantities and rates match BoQ. Marking as approved, queuing Stripe payment for Net-30.",
            timestamp: t(60 * 24 * 4),
            readBy: ["me", "u4", "u7"],
            reactions: [{ emoji: "✅", count: 1, reactedByMe: false }],
        },
        {
            id: "sw4",
            roomId: "ext-steelco",
            senderId: "me",
            type: "text",
            content: "Invoice #SW-441 matched to PO — payment queued. IntoAEC Revenue Dashboard updated.",
            timestamp: t(60 * 24 * 4),
            readBy: ["me", "u4", "u7"],
            reactions: [],
        },
    ],
};
