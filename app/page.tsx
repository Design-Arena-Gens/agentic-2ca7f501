'use client'

import { useState, useEffect } from 'react'
import { MessageSquare, Send, Clock, CheckCircle, AlertCircle, Settings, Bot } from 'lucide-react'
import { format } from 'date-fns'

interface Message {
  id: string
  contact: string
  content: string
  timestamp: Date
  status: 'pending' | 'read' | 'responded'
  aiSuggestion?: string
}

interface ScheduledMessage {
  id: string
  contact: string
  content: string
  scheduledTime: Date
  status: 'pending' | 'sent'
}

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      contact: 'John Doe',
      content: 'Hey, can we schedule a meeting for tomorrow?',
      timestamp: new Date(Date.now() - 3600000),
      status: 'pending',
      aiSuggestion: 'Sure! I have availability tomorrow. What time works best for you?'
    },
    {
      id: '2',
      contact: 'Sarah Smith',
      content: 'Thanks for your help earlier!',
      timestamp: new Date(Date.now() - 7200000),
      status: 'read',
      aiSuggestion: 'You\'re welcome! Happy to help anytime.'
    },
    {
      id: '3',
      contact: 'Mike Johnson',
      content: 'Quick question about the project',
      timestamp: new Date(Date.now() - 1800000),
      status: 'pending',
      aiSuggestion: 'Of course! What would you like to know about the project?'
    }
  ])

  const [scheduledMessages, setScheduledMessages] = useState<ScheduledMessage[]>([
    {
      id: '1',
      contact: 'Team Group',
      content: 'Good morning team! Don\'t forget our standup at 10 AM.',
      scheduledTime: new Date(Date.now() + 86400000),
      status: 'pending'
    }
  ])

  const [selectedMessage, setSelectedMessage] = useState<Message | null>(null)
  const [activeTab, setActiveTab] = useState<'inbox' | 'scheduled' | 'settings'>('inbox')
  const [autoResponseEnabled, setAutoResponseEnabled] = useState(false)
  const [responseDelay, setResponseDelay] = useState(30)
  const [newScheduleContact, setNewScheduleContact] = useState('')
  const [newScheduleContent, setNewScheduleContent] = useState('')
  const [newScheduleTime, setNewScheduleTime] = useState('')

  const handleSendSuggestion = (messageId: string) => {
    setMessages(messages.map(msg =>
      msg.id === messageId
        ? { ...msg, status: 'responded' as const }
        : msg
    ))
    setSelectedMessage(null)
  }

  const handleEditAndSend = (messageId: string, editedContent: string) => {
    setMessages(messages.map(msg =>
      msg.id === messageId
        ? { ...msg, status: 'responded' as const, aiSuggestion: editedContent }
        : msg
    ))
    setSelectedMessage(null)
  }

  const handleScheduleMessage = () => {
    if (newScheduleContact && newScheduleContent && newScheduleTime) {
      const newMessage: ScheduledMessage = {
        id: Date.now().toString(),
        contact: newScheduleContact,
        content: newScheduleContent,
        scheduledTime: new Date(newScheduleTime),
        status: 'pending'
      }
      setScheduledMessages([...scheduledMessages, newMessage])
      setNewScheduleContact('')
      setNewScheduleContent('')
      setNewScheduleTime('')
    }
  }

  const pendingCount = messages.filter(m => m.status === 'pending').length

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50">
      {/* Header */}
      <header className="bg-whatsapp-dark text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MessageSquare className="w-8 h-8" />
              <h1 className="text-2xl font-bold">WhatsApp Automation Assistant</h1>
            </div>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 bg-whatsapp-green px-4 py-2 rounded-full">
                <CheckCircle className="w-5 h-5" />
                <span className="font-medium">Policy Compliant</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-4">
              <div className="bg-orange-100 p-3 rounded-lg">
                <AlertCircle className="w-6 h-6 text-orange-600" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Pending Messages</p>
                <p className="text-3xl font-bold text-gray-900">{pendingCount}</p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-4">
              <div className="bg-green-100 p-3 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Responded Today</p>
                <p className="text-3xl font-bold text-gray-900">
                  {messages.filter(m => m.status === 'responded').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-4">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Clock className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <p className="text-gray-600 text-sm">Scheduled Messages</p>
                <p className="text-3xl font-bold text-gray-900">{scheduledMessages.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-xl shadow-md mb-8">
          <div className="flex border-b">
            <button
              onClick={() => setActiveTab('inbox')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'inbox'
                  ? 'text-whatsapp-green border-b-2 border-whatsapp-green'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <MessageSquare className="w-5 h-5" />
                Inbox
              </div>
            </button>
            <button
              onClick={() => setActiveTab('scheduled')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'scheduled'
                  ? 'text-whatsapp-green border-b-2 border-whatsapp-green'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Clock className="w-5 h-5" />
                Scheduled
              </div>
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`flex-1 px-6 py-4 font-medium transition-colors ${
                activeTab === 'settings'
                  ? 'text-whatsapp-green border-b-2 border-whatsapp-green'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                <Settings className="w-5 h-5" />
                Settings
              </div>
            </button>
          </div>

          <div className="p-6">
            {/* Inbox Tab */}
            {activeTab === 'inbox' && (
              <div className="space-y-4">
                {messages.map(message => (
                  <div
                    key={message.id}
                    className={`border rounded-lg p-4 transition-all ${
                      message.status === 'pending'
                        ? 'border-orange-300 bg-orange-50'
                        : message.status === 'responded'
                        ? 'border-green-300 bg-green-50'
                        : 'border-gray-200 bg-white'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-gray-900">{message.contact}</h3>
                        <p className="text-sm text-gray-500">
                          {format(message.timestamp, 'MMM d, yyyy h:mm a')}
                        </p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          message.status === 'pending'
                            ? 'bg-orange-200 text-orange-800'
                            : message.status === 'responded'
                            ? 'bg-green-200 text-green-800'
                            : 'bg-blue-200 text-blue-800'
                        }`}
                      >
                        {message.status}
                      </span>
                    </div>

                    <div className="bg-white rounded-lg p-3 mb-3">
                      <p className="text-gray-700">{message.content}</p>
                    </div>

                    {message.aiSuggestion && message.status === 'pending' && (
                      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
                        <div className="flex items-start gap-2 mb-2">
                          <Bot className="w-5 h-5 text-blue-600 mt-0.5" />
                          <div className="flex-1">
                            <p className="text-sm font-medium text-blue-900 mb-1">AI Suggestion</p>
                            <p className="text-sm text-gray-700">{message.aiSuggestion}</p>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-3">
                          <button
                            onClick={() => handleSendSuggestion(message.id)}
                            className="flex-1 bg-whatsapp-green text-white px-4 py-2 rounded-lg hover:bg-whatsapp-dark transition-colors flex items-center justify-center gap-2"
                          >
                            <Send className="w-4 h-4" />
                            Send Response
                          </button>
                          <button
                            onClick={() => setSelectedMessage(message)}
                            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                          >
                            Edit
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Scheduled Tab */}
            {activeTab === 'scheduled' && (
              <div className="space-y-6">
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-4">Schedule New Message</h3>
                  <div className="space-y-3">
                    <input
                      type="text"
                      placeholder="Contact name or number"
                      value={newScheduleContact}
                      onChange={(e) => setNewScheduleContact(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-whatsapp-green focus:border-transparent"
                    />
                    <textarea
                      placeholder="Message content"
                      value={newScheduleContent}
                      onChange={(e) => setNewScheduleContent(e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-whatsapp-green focus:border-transparent"
                    />
                    <input
                      type="datetime-local"
                      value={newScheduleTime}
                      onChange={(e) => setNewScheduleTime(e.target.value)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-whatsapp-green focus:border-transparent"
                    />
                    <button
                      onClick={handleScheduleMessage}
                      className="w-full bg-whatsapp-green text-white px-4 py-2 rounded-lg hover:bg-whatsapp-dark transition-colors flex items-center justify-center gap-2"
                    >
                      <Clock className="w-4 h-4" />
                      Schedule Message
                    </button>
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="font-semibold text-gray-900">Upcoming Messages</h3>
                  {scheduledMessages.map(msg => (
                    <div
                      key={msg.id}
                      className="border border-gray-200 rounded-lg p-4 bg-white"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h4 className="font-medium text-gray-900">{msg.contact}</h4>
                          <p className="text-sm text-gray-500">
                            {format(msg.scheduledTime, 'MMM d, yyyy h:mm a')}
                          </p>
                        </div>
                        <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                          {msg.status}
                        </span>
                      </div>
                      <p className="text-gray-700 text-sm">{msg.content}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-yellow-600 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-yellow-900 mb-1">WhatsApp Policy Compliance</h3>
                      <p className="text-sm text-yellow-800">
                        This tool follows WhatsApp's terms of service. Auto-responses require user approval,
                        messages respect rate limits, and all automation is transparent to recipients.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-4">Automation Settings</h3>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">AI Response Suggestions</p>
                        <p className="text-sm text-gray-600">Get AI-powered response suggestions for incoming messages</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" checked className="sr-only peer" readOnly />
                        <div className="w-11 h-6 bg-whatsapp-green rounded-full peer peer-focus:ring-4 peer-focus:ring-green-300"></div>
                        <div className="absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform peer-checked:translate-x-5"></div>
                      </label>
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">Auto-Response (with approval)</p>
                        <p className="text-sm text-gray-600">Automatically send responses after your approval</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={autoResponseEnabled}
                          onChange={(e) => setAutoResponseEnabled(e.target.checked)}
                          className="sr-only peer"
                        />
                        <div className={`w-11 h-6 rounded-full peer peer-focus:ring-4 peer-focus:ring-green-300 ${autoResponseEnabled ? 'bg-whatsapp-green' : 'bg-gray-300'}`}></div>
                        <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${autoResponseEnabled ? 'translate-x-5' : ''}`}></div>
                      </label>
                    </div>

                    <div>
                      <label className="block font-medium text-gray-900 mb-2">
                        Response Delay (seconds): {responseDelay}
                      </label>
                      <input
                        type="range"
                        min="5"
                        max="300"
                        value={responseDelay}
                        onChange={(e) => setResponseDelay(Number(e.target.value))}
                        className="w-full"
                      />
                      <p className="text-sm text-gray-600 mt-1">
                        Adds natural delay before sending responses
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-lg p-4">
                  <h3 className="font-semibold text-gray-900 mb-2">Connection Status</h3>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-500 rounded-full animate-pulse"></div>
                    <p className="text-sm text-gray-600">
                      Demo Mode - Connect your WhatsApp Business API to activate
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Info Footer */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="font-semibold text-gray-900 mb-3">How It Works</h3>
          <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-600">
            <div>
              <h4 className="font-medium text-gray-900 mb-1">📱 Read & Understand</h4>
              <p>AI analyzes incoming messages and understands context to provide relevant suggestions</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-1">✏️ Review & Approve</h4>
              <p>You maintain full control - review, edit, or approve all AI-suggested responses</p>
            </div>
            <div>
              <h4 className="font-medium text-gray-900 mb-1">⏰ Schedule & Manage</h4>
              <p>Schedule messages for optimal timing and manage all conversations in one place</p>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      {selectedMessage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">Edit Response</h3>
            <textarea
              defaultValue={selectedMessage.aiSuggestion}
              rows={4}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-whatsapp-green focus:border-transparent mb-4"
            />
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setSelectedMessage(null)}
                className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  const textarea = document.querySelector('textarea') as HTMLTextAreaElement
                  handleEditAndSend(selectedMessage.id, textarea.value)
                }}
                className="bg-whatsapp-green text-white px-4 py-2 rounded-lg hover:bg-whatsapp-dark transition-colors flex items-center gap-2"
              >
                <Send className="w-4 h-4" />
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
