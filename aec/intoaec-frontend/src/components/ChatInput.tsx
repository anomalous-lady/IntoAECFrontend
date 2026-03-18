"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { Paperclip, Send, X, FileText, Image as ImageIcon } from "lucide-react";
import { useChatStore } from "@/store/chatStore";
import { Button } from "@/components/ui/button";

export function ChatInput() {
    const { selectedRoomId, sendMessage } = useChatStore();
    const [text, setText] = useState("");
    const [attachedFile, setAttachedFile] = useState<{
        name: string;
        type: "image" | "pdf" | "file";
        preview?: string;
        size: string;
    } | null>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Auto-resize textarea
    useEffect(() => {
        const ta = textareaRef.current;
        if (!ta) return;
        ta.style.height = "auto";
        ta.style.height = Math.min(ta.scrollHeight, 120) + "px";
    }, [text]);

    const canSend = text.trim().length > 0 || attachedFile !== null;

    const handleSend = useCallback(() => {
        if (!canSend || !selectedRoomId) return;

        if (attachedFile) {
            if (attachedFile.type === "image" && attachedFile.preview) {
                sendMessage(text || `Shared an image: ${attachedFile.name}`, "image", {
                    imageUrl: attachedFile.preview,
                    imageCaption: text || attachedFile.name,
                    content: text || `Shared: ${attachedFile.name}`,
                });
            } else {
                sendMessage(text || `Shared a file`, "pdf", {
                    fileName: attachedFile.name,
                    fileSize: attachedFile.size,
                    content: text || `Shared: ${attachedFile.name}`,
                });
            }
            setAttachedFile(null);
        } else {
            sendMessage(text, "text");
        }

        setText("");
        if (textareaRef.current) {
            textareaRef.current.style.height = "auto";
        }
    }, [canSend, selectedRoomId, text, attachedFile, sendMessage]);

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const sizeKB = file.size / 1024;
        const sizeStr =
            sizeKB < 1024
                ? `${sizeKB.toFixed(0)} KB`
                : `${(sizeKB / 1024).toFixed(1)} MB`;

        if (file.type.startsWith("image/")) {
            const reader = new FileReader();
            reader.onload = (ev) => {
                setAttachedFile({
                    name: file.name,
                    type: "image",
                    preview: ev.target?.result as string,
                    size: sizeStr,
                });
            };
            reader.readAsDataURL(file);
        } else {
            setAttachedFile({
                name: file.name,
                type: file.name.endsWith(".pdf") ? "pdf" : "file",
                size: sizeStr,
            });
        }

        // Reset file input
        e.target.value = "";
    };

    if (!selectedRoomId) return null;

    return (
        <div
            className="px-4 pb-4 pt-2 flex-shrink-0"
            style={{ background: "#0f1117" }}
        >
            {/* Attachment preview */}
            {attachedFile && (
                <div
                    className="mb-2 flex items-center gap-2.5 rounded-xl px-3 py-2.5"
                    style={{
                        background: "#161b22",
                        border: "1px solid #2d3748",
                    }}
                >
                    {attachedFile.type === "image" && attachedFile.preview ? (
                        <>
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={attachedFile.preview}
                                alt="preview"
                                className="w-10 h-10 object-cover rounded-lg flex-shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-medium truncate" style={{ color: "#f1f5f9" }}>
                                    {attachedFile.name}
                                </p>
                                <p className="text-[11px]" style={{ color: "#64748b" }}>
                                    Image · {attachedFile.size}
                                </p>
                            </div>
                        </>
                    ) : (
                        <>
                            <div
                                className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                                style={{ background: "rgba(239,68,68,0.15)" }}
                            >
                                <FileText className="w-5 h-5" style={{ color: "#ef4444" }} />
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-xs font-medium truncate" style={{ color: "#f1f5f9" }}>
                                    {attachedFile.name}
                                </p>
                                <p className="text-[11px]" style={{ color: "#64748b" }}>
                                    {attachedFile.type === "pdf" ? "PDF" : "File"} · {attachedFile.size}
                                </p>
                            </div>
                        </>
                    )}
                    <button
                        onClick={() => setAttachedFile(null)}
                        className="p-1 rounded hover:bg-white/5 flex-shrink-0"
                        style={{ color: "#64748b" }}
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>
            )}

            {/* Composer box */}
            <div
                className="flex items-end gap-2 rounded-xl px-3 py-2"
                style={{
                    background: "#161b22",
                    border: "1px solid #2d3748",
                    boxShadow: "0 0 0 0 transparent",
                    transition: "box-shadow 0.15s ease",
                }}
                onFocus={(e) => {
                    (e.currentTarget as HTMLDivElement).style.boxShadow =
                        "0 0 0 1px rgba(59,130,246,0.4)";
                    (e.currentTarget as HTMLDivElement).style.borderColor =
                        "rgba(59,130,246,0.5)";
                }}
                onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget)) {
                        (e.currentTarget as HTMLDivElement).style.boxShadow = "";
                        (e.currentTarget as HTMLDivElement).style.borderColor = "#2d3748";
                    }
                }}
            >
                {/* File upload */}
                <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    accept="image/*,.pdf,.doc,.docx,.xls,.xlsx"
                    onChange={handleFileChange}
                />
                <button
                    onClick={() => fileInputRef.current?.click()}
                    className="p-1.5 rounded-lg hover:bg-white/5 flex-shrink-0 transition-colors mb-0.5"
                    style={{ color: "#64748b" }}
                    title="Attach file"
                >
                    <Paperclip className="w-4.5 h-4.5" />
                </button>

                {/* Textarea */}
                <textarea
                    ref={textareaRef}
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Message the team... (Enter to send, Shift+Enter for newline)"
                    rows={1}
                    className="flex-1 bg-transparent resize-none text-sm outline-none border-0 py-1.5 placeholder:text-[#475569] leading-relaxed"
                    style={{
                        color: "#f1f5f9",
                        minHeight: 36,
                        maxHeight: 120,
                        scrollbarWidth: "none",
                    }}
                />

                {/* Send button */}
                <button
                    onClick={handleSend}
                    disabled={!canSend}
                    className="p-2 rounded-lg flex-shrink-0 mb-0.5 transition-all"
                    style={{
                        background: canSend ? "#3b82f6" : "#1f2937",
                        color: canSend ? "#fff" : "#374151",
                        cursor: canSend ? "pointer" : "not-allowed",
                        boxShadow: canSend ? "0 2px 8px rgba(59,130,246,0.35)" : "none",
                    }}
                >
                    <Send className="w-4 h-4" />
                </button>
            </div>

            <p className="text-center text-[10px] mt-2" style={{ color: "#37415180" }}>
                IntoAEC internal communications are end-to-end encrypted and stored natively.
            </p>
        </div>
    );
}
