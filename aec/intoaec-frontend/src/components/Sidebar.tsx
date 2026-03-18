"use client";

import { useState, useMemo, useEffect } from "react";
import {
  Hash,
  MessageSquare,
  Plus,
  Search,
  ChevronRight,
  ChevronDown,
  Users,
  Inbox,
  ExternalLink,
  X,
} from "lucide-react";
import { useChatStore } from "@/store/chatStore";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { NewWarRoomModal } from "./NewWarRoomModal";
import { cn } from "@/lib/utils";

// Avatar colour helper
const getAvatarStyle = (color: string) => ({
  background: color,
});

interface AvatarProps {
  initials: string;
  color: string;
  size?: number;
  online?: boolean;
}

function Avatar({ initials, color, size = 28, online }: AvatarProps) {
  return (
    <div className="relative flex-shrink-0">
      <div
        className="avatar-initials text-white"
        style={{
          ...getAvatarStyle(color),
          width: size,
          height: size,
          fontSize: size <= 28 ? 10 : 12,
          borderRadius: 6,
        }}
      >
        {initials}
      </div>
      {online !== undefined && (
        <span
          className="absolute -bottom-0.5 -right-0.5 rounded-full border"
          style={{
            width: 7,
            height: 7,
            background: online ? "#22c55e" : "#6b7280",
            borderColor: "#161b22",
            borderWidth: 1.5,
          }}
        />
      )}
    </div>
  );
}

export function Sidebar() {
  const {
    rooms,
    users,
    selectedRoomId,
    selectRoom,
    sidebarOpen,
    setSidebarOpen,
    sidebarSearch,
    setSidebarSearch,
    internalExpanded,
    setInternalExpanded,
    externalExpanded,
    setExternalExpanded,
  } = useChatStore();

  const [warRoomModalOpen, setWarRoomModalOpen] = useState(false);

  // Close sidebar on mobile when room selected
  useEffect(() => {
    if (selectedRoomId && window.innerWidth < 768) {
      setSidebarOpen(false);
    }
  }, [selectedRoomId, setSidebarOpen]);

  const q = sidebarSearch.toLowerCase();

  const dms = useMemo(
    () =>
      rooms
        .filter((r) => r.type === "dm")
        .filter((r) => !q || r.name.toLowerCase().includes(q)),
    [rooms, q]
  );

  const warRooms = useMemo(
    () =>
      rooms
        .filter((r) => r.type === "warroom")
        .filter((r) => !q || r.name.toLowerCase().includes(q)),
    [rooms, q]
  );

  const externalChats = useMemo(
    () =>
      rooms
        .filter((r) => r.type === "external")
        .filter((r) => !q || r.name.toLowerCase().includes(q)),
    [rooms, q]
  );

  const totalInternalUnread = useMemo(
    () => [...dms, ...warRooms].reduce((acc, r) => acc + r.unreadCount, 0),
    [dms, warRooms]
  );

  const totalExternalUnread = useMemo(
    () => externalChats.reduce((acc, r) => acc + r.unreadCount, 0),
    [externalChats]
  );

  const getUserForDm = (room: (typeof rooms)[0]) => {
    const otherId = room.memberIds.find((id) => id !== "me");
    return users.find((u) => u.id === otherId);
  };

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/60 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed md:relative z-50 md:z-auto",
          "flex flex-col h-full",
          "border-r transition-transform duration-200 ease-in-out",
          "md:translate-x-0",
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        )}
        style={{
          width: 280,
          background: "#161b22",
          borderColor: "#2d3748",
          flexShrink: 0,
        }}
      >
        {/* Workspace header */}
        <div
          className="flex items-center justify-between px-4 h-14 border-b flex-shrink-0"
          style={{ borderColor: "#2d3748" }}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="w-7 h-7 rounded-md flex items-center justify-center font-bold text-xs text-white"
              style={{ background: "linear-gradient(135deg, #3b82f6, #1d4ed8)" }}
            >
              IA
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-semibold text-sm text-[#f1f5f9]">
                IntoAEC
              </span>
              <span className="text-[10px] text-[#64748b]">Workspace</span>
            </div>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="md:hidden p-1 rounded hover:bg-white/5 text-[#64748b]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Search */}
        <div className="px-3 pt-3 pb-2 flex-shrink-0">
          <div className="relative">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 pointer-events-none"
              style={{ color: "#64748b" }}
            />
            <Input
              placeholder="Search chats…"
              value={sidebarSearch}
              onChange={(e) => setSidebarSearch(e.target.value)}
              className="pl-8 h-8 text-xs border-0"
              style={{
                background: "#1f2937",
                color: "#f1f5f9",
                boxShadow: "0 0 0 1px #2d3748",
              }}
            />
          </div>
        </div>

        {/* Scrollable content */}
        <div
          className="flex-1 overflow-y-auto px-2 pb-4 space-y-0.5"
          style={{ scrollbarWidth: "thin" }}
        >
          {/* ── INTERNAL CHATS ── */}
          <div className="mb-1">
            <button
              onClick={() => setInternalExpanded(!internalExpanded)}
              className="w-full flex items-center gap-1.5 px-2 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-md hover:bg-white/5 transition-colors mt-1"
              style={{ color: "#94a3b8" }}
            >
              {internalExpanded ? (
                <ChevronDown className="w-3.5 h-3.5" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5" />
              )}
              <span className="flex-1 text-left">Internal Chats</span>
              {!internalExpanded && totalInternalUnread > 0 && (
                <Badge
                  className="h-4 px-1 text-[10px] font-bold"
                  style={{ background: "#3b82f6", color: "#fff" }}
                >
                  {totalInternalUnread}
                </Badge>
              )}
            </button>

            {internalExpanded && (
              <div className="mt-0.5">
                {/* All Unreads row */}
                {totalInternalUnread > 0 && (
                  <div className="chat-row" style={{ color: "#94a3b8" }}>
                    <Inbox className="w-4 h-4 flex-shrink-0" style={{ color: "#64748b" }} />
                    <span className="flex-1 text-xs">All unreads</span>
                    <Badge
                      className="h-4 px-1.5 text-[10px] font-bold"
                      style={{ background: "#ef4444", color: "#fff" }}
                    >
                      {totalInternalUnread}
                    </Badge>
                  </div>
                )}

                {/* DMs header label */}
                <div
                  className="px-2 pt-3 pb-1 text-[10px] font-semibold uppercase tracking-widest"
                  style={{ color: "#475569" }}
                >
                  Direct Messages
                </div>

                {dms.length === 0 && (
                  <p className="px-3 py-1 text-xs" style={{ color: "#475569" }}>
                    No DMs found
                  </p>
                )}

                {dms.map((room) => {
                  const user = getUserForDm(room);
                  const isActive = selectedRoomId === room.id;
                  return (
                    <button
                      key={room.id}
                      onClick={() => selectRoom(room.id)}
                      className={cn("chat-row w-full text-left", isActive && "active")}
                    >
                      {user ? (
                        <Avatar
                          initials={user.initials}
                          color={user.avatarColor}
                          online={user.isOnline}
                        />
                      ) : (
                        <div
                          className="w-7 h-7 rounded-md flex-shrink-0"
                          style={{ background: "#374151" }}
                        />
                      )}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span
                            className="text-xs font-medium truncate"
                            style={{
                              color: isActive ? "#3b82f6" : room.unreadCount > 0 ? "#f1f5f9" : "#94a3b8",
                              fontWeight: room.unreadCount > 0 ? 600 : 400,
                            }}
                          >
                            {room.name}
                          </span>
                          <span className="text-[10px] ml-1 flex-shrink-0" style={{ color: "#475569" }}>
                            {room.lastMessageTime}
                          </span>
                        </div>
                        <p
                          className="text-[11px] truncate"
                          style={{ color: "#64748b" }}
                        >
                          {room.lastMessage}
                        </p>
                      </div>
                      {room.unreadCount > 0 && (
                        <Badge
                          className="h-4 min-w-4 px-1 text-[10px] font-bold flex-shrink-0"
                          style={{ background: "#3b82f6", color: "#fff" }}
                        >
                          {room.unreadCount}
                        </Badge>
                      )}
                    </button>
                  );
                })}

                {/* War Rooms header label */}
                <div
                  className="px-2 pt-3 pb-1 flex items-center justify-between"
                >
                  <span className="text-[10px] font-semibold uppercase tracking-widest" style={{ color: "#475569" }}>
                    War Rooms
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setWarRoomModalOpen(true)}
                    className="h-5 w-5 hover:bg-white/5 rounded"
                    style={{ color: "#64748b" }}
                    title="New War Room"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </Button>
                </div>

                {warRooms.length === 0 && (
                  <p className="px-3 py-1 text-xs" style={{ color: "#475569" }}>
                    No War Rooms found
                  </p>
                )}

                {warRooms.map((room) => {
                  const isActive = selectedRoomId === room.id;
                  return (
                    <button
                      key={room.id}
                      onClick={() => selectRoom(room.id)}
                      className={cn("chat-row w-full text-left", isActive && "active")}
                    >
                      <Hash
                        className="w-4 h-4 flex-shrink-0"
                        style={{ color: isActive ? "#3b82f6" : "#64748b" }}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span
                            className="text-xs truncate"
                            style={{
                              color: isActive ? "#3b82f6" : room.unreadCount > 0 ? "#f1f5f9" : "#94a3b8",
                              fontWeight: room.unreadCount > 0 ? 600 : 400,
                            }}
                          >
                            {room.name}
                          </span>
                        </div>
                        <p className="text-[11px] truncate" style={{ color: "#64748b" }}>
                          {room.lastMessage}
                        </p>
                      </div>
                      {room.unreadCount > 0 && (
                        <Badge
                          className="h-4 min-w-4 px-1 text-[10px] font-bold flex-shrink-0"
                          style={{ background: "#3b82f6", color: "#fff" }}
                        >
                          {room.unreadCount}
                        </Badge>
                      )}
                    </button>
                  );
                })}

                {/* New War Room button */}
                <button
                  onClick={() => setWarRoomModalOpen(true)}
                  className="chat-row w-full text-left mt-1"
                  style={{ color: "#64748b" }}
                >
                  <div
                    className="w-4 h-4 rounded flex items-center justify-center flex-shrink-0"
                    style={{ background: "#1f2937" }}
                  >
                    <Plus className="w-3 h-3" />
                  </div>
                  <span className="text-xs">New War Room</span>
                </button>
              </div>
            )}
          </div>

          {/* Divider */}
          <div className="my-2 mx-2 border-t" style={{ borderColor: "#2d3748" }} />

          {/* ── EXTERNAL CHATS ── */}
          <div>
            <button
              onClick={() => setExternalExpanded(!externalExpanded)}
              className="w-full flex items-center gap-1.5 px-2 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-md hover:bg-white/5 transition-colors"
              style={{ color: "#22c55e" }}
            >
              {externalExpanded ? (
                <ChevronDown className="w-3.5 h-3.5" />
              ) : (
                <ChevronRight className="w-3.5 h-3.5" />
              )}
              <ExternalLink className="w-3 h-3" />
              <span className="flex-1 text-left">External Chats</span>
              {!externalExpanded && totalExternalUnread > 0 && (
                <Badge
                  className="h-4 px-1 text-[10px] font-bold"
                  style={{ background: "#22c55e", color: "#052e16" }}
                >
                  {totalExternalUnread}
                </Badge>
              )}
            </button>

            {externalExpanded && (
              <div className="mt-0.5">
                {externalChats.length === 0 && (
                  <p className="px-3 py-1 text-xs" style={{ color: "#475569" }}>
                    No external chats found
                  </p>
                )}
                {externalChats.map((room) => {
                  const isActive = selectedRoomId === room.id;
                  return (
                    <button
                      key={room.id}
                      onClick={() => selectRoom(room.id)}
                      className="chat-row w-full text-left border-l-2"
                      style={{
                        background: isActive ? "rgba(34, 197, 94, 0.1)" : undefined,
                        borderLeftColor: "#22c55e",
                        paddingLeft: 10,
                      }}
                    >
                      <MessageSquare
                        className="w-4 h-4 flex-shrink-0"
                        style={{ color: "#22c55e" }}
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <span
                            className="text-xs font-medium truncate"
                            style={{
                              color: room.unreadCount > 0 ? "#f1f5f9" : "#94a3b8",
                              fontWeight: room.unreadCount > 0 ? 600 : 400,
                            }}
                          >
                            {room.name}
                          </span>
                          <span className="text-[10px]" style={{ color: "#475569" }}>
                            {room.lastMessageTime}
                          </span>
                        </div>
                        {room.vendorContact && (
                          <p className="text-[11px] truncate" style={{ color: "#64748b" }}>
                            {room.vendorContact}
                          </p>
                        )}
                      </div>
                      {room.unreadCount > 0 && (
                        <Badge
                          className="h-4 min-w-4 px-1 text-[10px] font-bold flex-shrink-0"
                          style={{ background: "#22c55e", color: "#052e16" }}
                        >
                          {room.unreadCount}
                        </Badge>
                      )}
                    </button>
                  );
                })}

                {/* Future external module note */}
                <div
                  className="mx-2 mt-3 p-2.5 rounded-lg text-[11px] leading-relaxed"
                  style={{
                    background: "rgba(34, 197, 94, 0.06)",
                    border: "1px solid rgba(34, 197, 94, 0.15)",
                    color: "#4ade80",
                  }}
                >
                  <div className="flex items-center gap-1.5 mb-1 font-semibold">
                    <Users className="w-3 h-3" />
                    Module 2 – Coming soon
                  </div>
                  <p style={{ color: "#6b7280" }}>
                    Full vendor communication suite with document tracking
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom: current user info */}
        <div
          className="px-3 py-3 border-t flex items-center gap-2.5 flex-shrink-0"
          style={{ borderColor: "#2d3748", background: "#0f1117" }}
        >
          <div className="relative flex-shrink-0">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center font-semibold text-xs text-white"
              style={{ background: "#3b82f6" }}
            >
              AM
            </div>
            <span
              className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2"
              style={{ background: "#22c55e", borderColor: "#0f1117" }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold truncate" style={{ color: "#f1f5f9" }}>
              Arjun Mehta
            </p>
            <p className="text-[11px] truncate" style={{ color: "#22c55e" }}>
              ● Online
            </p>
          </div>
        </div>
      </aside>

      <NewWarRoomModal
        open={warRoomModalOpen}
        onClose={() => setWarRoomModalOpen(false)}
      />
    </>
  );
}