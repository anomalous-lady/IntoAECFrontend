"use client";

import { create } from "zustand";
import { ROOMS, MESSAGES, USERS, type Room, type Message, type User } from "@/data/mockData";

interface ChatState {
    // Data
    users: User[];
    rooms: Room[];
    messages: Record<string, Message[]>;

    // UI State
    selectedRoomId: string | null;
    sidebarOpen: boolean;
    rightPaneOpen: boolean;
    globalSearch: string;
    sidebarSearch: string;
    internalExpanded: boolean;
    externalExpanded: boolean;

    // Current user
    currentUserId: string;

    // Derived
    selectedRoom: Room | null;
    selectedMessages: Message[];

    // Actions
    selectRoom: (roomId: string) => void;
    sendMessage: (content: string, type?: Message["type"], extra?: Partial<Message>) => void;
    createWarRoom: (name: string, description: string, memberIds: string[]) => void;
    toggleSidebar: () => void;
    setSidebarOpen: (open: boolean) => void;
    toggleRightPane: () => void;
    setGlobalSearch: (q: string) => void;
    setSidebarSearch: (q: string) => void;
    setInternalExpanded: (v: boolean) => void;
    setExternalExpanded: (v: boolean) => void;
    markRoomRead: (roomId: string) => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
    // Initial data
    users: USERS,
    rooms: ROOMS,
    messages: MESSAGES,

    // UI
    selectedRoomId: null,
    sidebarOpen: false,
    rightPaneOpen: false,
    globalSearch: "",
    sidebarSearch: "",
    internalExpanded: true,
    externalExpanded: false,

    // Current logged-in user
    currentUserId: "me",

    // Derived (computed) — these re-derive from current state
    get selectedRoom() {
        const id = get().selectedRoomId;
        return id ? get().rooms.find((r) => r.id === id) ?? null : null;
    },
    get selectedMessages() {
        const id = get().selectedRoomId;
        return id ? get().messages[id] ?? [] : [];
    },

    // ── Actions ──

    selectRoom: (roomId) => {
        set({ selectedRoomId: roomId, rightPaneOpen: false });
        // Mark as read
        get().markRoomRead(roomId);
    },

    sendMessage: (content, type = "text", extra = {}) => {
        const { selectedRoomId, currentUserId, messages, rooms } = get();
        if (!selectedRoomId || !content.trim()) return;

        const newMsg: Message = {
            id: `msg-${Date.now()}`,
            roomId: selectedRoomId,
            senderId: currentUserId,
            type,
            content,
            timestamp: new Date().toISOString(),
            readBy: [currentUserId],
            reactions: [],
            ...extra,
        };

        const roomMessages = messages[selectedRoomId] ?? [];
        const updatedMessages = { ...messages, [selectedRoomId]: [...roomMessages, newMsg] };

        // Update last message in rooms
        const updatedRooms = rooms.map((r) =>
            r.id === selectedRoomId
                ? { ...r, lastMessage: content, lastMessageTime: "Just now", unreadCount: 0 }
                : r
        );

        set({ messages: updatedMessages, rooms: updatedRooms });
    },

    createWarRoom: (name, description, memberIds) => {
        const newRoom: Room = {
            id: `wr-${Date.now()}`,
            type: "warroom",
            name: name.toLowerCase().replace(/\s+/g, "-"),
            description,
            memberIds: ["me", ...memberIds],
            unreadCount: 0,
            lastMessage: "War Room created",
            lastMessageTime: "Just now",
        };
        set((state) => ({ rooms: [...state.rooms, newRoom] }));
        get().selectRoom(newRoom.id);
    },

    toggleSidebar: () => set((s) => ({ sidebarOpen: !s.sidebarOpen })),
    setSidebarOpen: (open) => set({ sidebarOpen: open }),
    toggleRightPane: () => set((s) => ({ rightPaneOpen: !s.rightPaneOpen })),
    setGlobalSearch: (q) => set({ globalSearch: q }),
    setSidebarSearch: (q) => set({ sidebarSearch: q }),
    setInternalExpanded: (v) => set({ internalExpanded: v }),
    setExternalExpanded: (v) => set({ externalExpanded: v }),

    markRoomRead: (roomId) =>
        set((state) => ({
            rooms: state.rooms.map((r) =>
                r.id === roomId ? { ...r, unreadCount: 0 } : r
            ),
        })),
}));

// ── Selector helpers ──
export const useSelectedRoom = () => {
    const { rooms, selectedRoomId } = useChatStore();
    return selectedRoomId ? rooms.find((r) => r.id === selectedRoomId) ?? null : null;
};

export const useSelectedMessages = () => {
    const { messages, selectedRoomId } = useChatStore();
    return selectedRoomId ? messages[selectedRoomId] ?? [] : [];
};

export const useUser = (userId: string) => {
    const { users } = useChatStore();
    return users.find((u) => u.id === userId);
};

export const useCurrentUser = () => {
    const { users, currentUserId } = useChatStore();
    return users.find((u) => u.id === currentUserId)!;
};
