"use client";

import { Bell, HelpCircle, Menu, Search } from "lucide-react";
import { useChatStore } from "@/store/chatStore";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function TopBar() {
    const { toggleSidebar, globalSearch, setGlobalSearch } = useChatStore();
    const totalUnread = useChatStore((s) =>
        s.rooms.reduce((acc, r) => acc + r.unreadCount, 0)
    );

    return (
        <header
            className="flex items-center h-14 px-4 border-b shrink-0 z-50"
            style={{
                background: "#0f1117",
                borderColor: "#2d3748",
                boxShadow: "0 1px 0 0 rgba(255,255,255,0.04)",
            }}
        >
            {/* Left: hamburger (mobile) + logo + name */}
            <div className="flex items-center gap-3 min-w-0 mr-4">
                <button
                    onClick={toggleSidebar}
                    className="md:hidden p-1.5 rounded-md hover:bg-white/5 text-[#94a3b8] transition-colors"
                    aria-label="Toggle sidebar"
                >
                    <Menu className="w-5 h-5" />
                </button>

                {/* IntoAEC Logo */}
                <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm text-white flex-shrink-0 shadow-lg"
                    style={{ background: "linear-gradient(135deg, #3b82f6, #1d4ed8)" }}
                >
                    IA
                </div>

                <div className="hidden sm:flex flex-col leading-none">
                    <span className="font-semibold text-sm text-[#f1f5f9] tracking-tight">
                        IntoAEC
                    </span>
                    <span className="text-[10px] text-[#64748b] font-medium">
                        Siaratech Solutions
                    </span>
                </div>
            </div>

            {/* Center: Global search */}
            <div className="flex-1 max-w-xl mx-auto px-4">
                <div className="relative">
                    <Search
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
                        style={{ color: "#64748b" }}
                    />
                    <Input
                        value={globalSearch}
                        onChange={(e) => setGlobalSearch(e.target.value)}
                        placeholder="Search messages, people, files…"
                        className="pl-9 h-9 text-sm border-0"
                        style={{
                            background: "#1f2937",
                            color: "#f1f5f9",
                            boxShadow: "0 0 0 1px #2d3748",
                        }}
                    />
                </div>
            </div>

            {/* Right: actions + user */}
            <div className="flex items-center gap-1 ml-4">
                {/* Notifications bell */}
                <Button
                    variant="ghost"
                    size="icon"
                    className="relative h-9 w-9 hover:bg-white/5"
                    style={{ color: "#94a3b8" }}
                >
                    <Bell className="w-5 h-5" />
                    {totalUnread > 0 && (
                        <Badge
                            className="absolute -top-1 -right-1 h-4 min-w-4 p-0 flex items-center justify-center text-[10px] font-bold"
                            style={{ background: "#3b82f6", color: "#fff", boxShadow: "none" }}
                        >
                            {totalUnread > 9 ? "9+" : totalUnread}
                        </Badge>
                    )}
                </Button>

                {/* Help */}
                <Button
                    variant="ghost"
                    size="icon"
                    className="h-9 w-9 hover:bg-white/5"
                    style={{ color: "#94a3b8" }}
                >
                    <HelpCircle className="w-5 h-5" />
                </Button>

                {/* User avatar with online dot */}
                <div className="relative ml-2">
                    <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center font-semibold text-xs text-white cursor-pointer hover:ring-2 hover:ring-[#3b82f6] transition-all"
                        style={{ background: "#3b82f6" }}
                        title="Arjun Mehta (You)"
                    >
                        AM
                    </div>
                    <span
                        className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2"
                        style={{ background: "#22c55e", borderColor: "#0f1117" }}
                    />
                </div>
            </div>
        </header>
    );
}
