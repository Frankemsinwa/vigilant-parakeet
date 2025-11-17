"use client"

import { useState } from "react"
import { MessageCircle, X, Send } from "lucide-react"

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)

  const toggleChat = () => {
    setIsOpen(!isOpen)
  }

  return (
    <>
      {/* Chatbot FAB */}
      <button
        onClick={toggleChat}
        className="fixed bottom-8 right-8 bg-primary text-primary-foreground rounded-full w-16 h-16 flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 z-50"
        aria-label="Open chat"
      >
        <MessageCircle size={32} />
      </button>

      {/* Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-28 right-8 w-80 h-96 bg-card border border-border rounded-2xl shadow-2xl flex flex-col z-50">
          {/* Header */}
          <div className="flex items-center justify-between p-4 bg-primary text-primary-foreground rounded-t-2xl">
            <h3 className="font-bold">Chat with us</h3>
            <button onClick={toggleChat} aria-label="Close chat">
              <X size={20} />
            </button>
          </div>

          {/* Messages Area (Placeholder) */}
          <div className="flex-1 p-4 text-sm text-foreground/80">
            <p className="bg-muted p-2 rounded-lg max-w-xs">
              Hello! How can we help you today?
            </p>
          </div>

          {/* Input Area */}
          <div className="p-4 border-t border-border flex items-center gap-2">
            <input
              type="text"
              placeholder="Type your message..."
              className="flex-1 px-3 py-2 rounded-full bg-background border border-border focus:outline-none focus:ring-2 focus:ring-primary"
            />
            <button className="bg-primary text-primary-foreground rounded-full p-2">
              <Send size={20} />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
