"use client";

import { Phone, Info, Users, Hash, MessageSquare } from "lucide-react";
import { useChatStore, useSelectedRoom, useUser } from "@/store/chatStore";
import { Button } from "@/components/ui/button";

export function ChatHeader() {
    const selectedRoom = useSelectedRoom();
    const { toggleRightPane, rightPaneOpen, users } = useChatStore();

    if (!selectedRoom) return null;

    // For DMs, find the other user
    const otherUserId = selectedRoom.type === "dm"
        ? selectedRoom.memberIds.find((id) => id !== "me")
        : null;
    const otherUser = otherUserId ? users.find((u) => u.id === otherUserId) : null;

    const isOnline = otherUser?.isOnline ?? false;
    const memberCount = selectedRoom.memberIds.length;

    return (
        <div
            className="flex items-center px-4 h-14 border-b flex-shrink-0 gap-3"
            style={{
                background: "#161b22",
                borderColor: "#2d3748",
                boxShadow: "0 1px 0 0 rgba(255,255,255,0.04)",
            }}
        >
            {/* Icon + Name */}
            <div className="flex items-center gap-2.5 flex-1 min-w-0">
                {selectedRoom.type === "dm" && otherUser ? (
                    <div className="relative flex-shrink-0">
                        <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center font-semibold text-xs text-white"
                            style={{ background: otherUser.avatarColor }}
                        >
                            {otherUser.initials}
                        </div>
                        <span
                            className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2"
                            style={{
                                background: isOnline ? "#22c55e" : "#6b7280",
                                borderColor: "#161b22",
                            }}
                        />
                    </div>
                ) : selectedRoom.type === "warroom" ? (
                    <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: "rgba(59, 130, 246, 0.15)" }}
                    >
                        <Hash className="w-4 h-4" style={{ color: "#3b82f6" }} />
                    </div>
                ) : (
                    <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: "rgba(34, 197, 94, 0.12)" }}
                    >
                        <MessageSquare className="w-4 h-4" style={{ color: "#22c55e" }} />
                    </div>
                )}

                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                        {selectedRoom.type === "warroom" && (
                            <span className="text-sm font-bold" style={{ color: "#3b82f6" }}>
                                #
                            </span>
                        )}
                        <h2 className="font-semibold text-sm truncate" style={{ color: "#f1f5f9" }}>
                            {selectedRoom.name}
                        </h2>

                        {/* Inline status for DM */}
                        {selectedRoom.type === "dm" && otherUser && (
                            <span
                                className="text-xs flex-shrink-0"
                                style={{ color: isOnline ? "#22c55e" : "#6b7280" }}
                            >
                                ● {isOnline ? "Online" : `Last seen ${otherUser.lastSeen}`}
                            </span>
                        )}
                    </div>

                    <div className="flex items-center gap-2">
                        {selectedRoom.type === "dm" && otherUser && (
                            <span className="text-xs" style={{ color: "#64748b" }}>
                                {otherUser.role}
                            </span>
                        )}
                        {(selectedRoom.type === "warroom" || selectedRoom.type === "external") && (
                            <span className="text-xs" style={{ color: "#64748b" }}>
                                {memberCount} member{memberCount !== 1 ? "s" : ""}
                                {selectedRoom.type === "external" && selectedRoom.vendorContact && (
                                    <> · {selectedRoom.vendorContact}</>
                                )}
                            </span>
                        )}
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-0.5 flex-shrink-0">
                {/* Phone – future Plivo integration */}
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 hover:bg-white/5 rounded-lg"
                    title="Voice call (coming soon – Plivo integration)"
                    style={{ color: "#3b82f6" }}
                    disabled
                >
                    <Phone className="w-4 h-4" />
                </Button>

                {/* Info / toggle right pane */}
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleRightPane}
                    className="h-8 w-8 hover:bg-white/5 rounded-lg transition-colors"
                    title="Room details"
                    style={{
                        color: rightPaneOpen ? "#3b82f6" : "#94a3b8",
                        background: rightPaneOpen ? "rgba(59,130,246,0.12)" : undefined,
                    }}
                >
                    <Info className="w-4 h-4" />
                </Button>
            </div>
        </div>
    );
}
