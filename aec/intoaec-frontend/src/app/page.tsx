"use client";

import { TopBar } from "@/components/TopBar";
import { Sidebar } from "@/components/Sidebar";
import { ChatHeader } from "@/components/ChatHeader";
import { ChatWindow } from "@/components/ChatWindow";
import { ChatInput } from "@/components/ChatInput";
import { RightPane } from "@/components/RightPane";
import { useChatStore } from "@/store/chatStore";

export default function Home() {
  const { selectedRoomId } = useChatStore();

  return (
    <div
      className="flex flex-col h-screen overflow-hidden"
      style={{ background: "#0f1117" }}
    >
      {/* ── Top Bar ── */}
      <TopBar />

      {/* ── Main content: sidebar + chat + right pane ── */}
      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar */}
        <Sidebar />

        {/* Chat Area */}
        <main
          className="flex flex-col flex-1 min-w-0 overflow-hidden"
          style={{ background: "#0f1117" }}
        >
          {/* Chat header (only when room selected) */}
          {selectedRoomId && <ChatHeader />}

          {/* Message feed */}
          <ChatWindow />

          {/* Composer */}
          {selectedRoomId && <ChatInput />}
        </main>

        {/* Right detail pane (toggleable) */}
        <RightPane />
      </div>
    </div>
  );
}
