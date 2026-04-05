import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../context/AuthContext';
import { useApp, Conversation, Message } from '../context/AppContext';
import { coursesData } from '../data/courses';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { MessageSquare, Send, Search, ArrowLeft } from 'lucide-react';

function formatTime(date: Date) {
  const now = new Date();
  const diff = now.getTime() - new Date(date).getTime();
  if (diff < 60000) return 'Just now';
  if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)}h ago`;
  return new Date(date).toLocaleDateString();
}

export function MessagesPage() {
  const { user, isAuthenticated } = useAuth();
  const { conversations, sendMessage, markConversationRead, enrolledCourses } = useApp();
  const navigate = useNavigate();
  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileView, setMobileView] = useState<'list' | 'chat'>('list');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConvId, conversations]);

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <MessageSquare className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Sign in to view messages</h1>
          <Button onClick={() => navigate('/')} className="bg-blue-600 hover:bg-blue-700">Go Home</Button>
        </div>
      </div>
    );
  }

  // Build list of people the user can message
  const instructorContacts = enrolledCourses
    .map(c => coursesData.find(cd => cd.id === c.id))
    .filter(Boolean)
    .map(c => ({ id: c!.instructorId, name: c!.instructor }))
    .filter((v, i, arr) => arr.findIndex(x => x.id === v.id) === i);

  // Conversations involving this user
  const myConvs = conversations.filter(c => c.participantIds.includes(user.id));
  const filteredConvs = myConvs.filter(c => {
    const other = c.participantNames.find((_, i) => c.participantIds[i] !== user.id) ?? '';
    return other.toLowerCase().includes(searchQuery.toLowerCase());
  });

  const activeConv = myConvs.find(c => c.id === activeConvId) ?? null;

  const getOther = (conv: Conversation) => {
    const idx = conv.participantIds.findIndex(id => id !== user.id);
    return { id: conv.participantIds[idx], name: conv.participantNames[idx] };
  };

  const getLastMsg = (conv: Conversation): Message | null =>
    conv.messages.length > 0 ? conv.messages[conv.messages.length - 1] : null;

  const getUnread = (conv: Conversation) =>
    conv.messages.filter(m => m.receiverId === user.id && !m.read).length;

  const handleSelectConv = (convId: string) => {
    setActiveConvId(convId);
    markConversationRead(convId, user.id);
    setMobileView('chat');
  };

  const handleStartConv = (instructorId: string, instructorName: string) => {
    const convId = [user.id, instructorId].sort().join('_');
    const existing = myConvs.find(c => c.id === convId);
    if (existing) {
      handleSelectConv(convId);
    } else {
      sendMessage(user.id, user.name, instructorId, instructorName, 'Hi! I had a question about your course.');
      setActiveConvId(convId);
      setMobileView('chat');
    }
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeConv) return;
    const other = getOther(activeConv);
    sendMessage(user.id, user.name, other.id, other.name, newMessage.trim());
    setNewMessage('');
  };

  const ConversationList = () => (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b">
        <h2 className="font-bold text-gray-900 mb-3">Messages</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search conversations..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="pl-9 text-sm"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* New conversation starters */}
        {instructorContacts.length > 0 && filteredConvs.length === 0 && !searchQuery && (
          <div className="p-3 border-b bg-blue-50">
            <p className="text-xs font-medium text-blue-700 mb-2">Message your instructors</p>
            {instructorContacts.map(inst => (
              <button
                key={inst.id}
                onClick={() => handleStartConv(inst.id, inst.name)}
                className="w-full flex items-center gap-3 p-2 rounded-lg hover:bg-blue-100 transition-colors"
              >
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {inst.name.charAt(0)}
                </div>
                <span className="text-sm text-blue-800">{inst.name}</span>
              </button>
            ))}
          </div>
        )}

        {filteredConvs.length === 0 && (
          <div className="p-6 text-center text-gray-500 text-sm">
            {enrolledCourses.length === 0 ? (
              <>
                <MessageSquare className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                <p>Enroll in a course to message instructors.</p>
              </>
            ) : (
              <>
                <MessageSquare className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                <p>No conversations yet.</p>
                {instructorContacts.length > 0 && (
                  <div className="mt-3 space-y-2">
                    {instructorContacts.map(inst => (
                      <Button key={inst.id} size="sm" variant="outline" onClick={() => handleStartConv(inst.id, inst.name)}>
                        Message {inst.name}
                      </Button>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {filteredConvs.map(conv => {
          const other = getOther(conv);
          const lastMsg = getLastMsg(conv);
          const unread = getUnread(conv);
          const isActive = conv.id === activeConvId;

          return (
            <button
              key={conv.id}
              onClick={() => handleSelectConv(conv.id)}
              className={`w-full flex items-start gap-3 p-4 border-b hover:bg-gray-50 transition-colors text-left ${isActive ? 'bg-blue-50 border-l-2 border-l-blue-500' : ''}`}
            >
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">
                {other.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline">
                  <span className={`font-medium text-sm ${unread > 0 ? 'text-gray-900' : 'text-gray-700'}`}>{other.name}</span>
                  {lastMsg && <span className="text-xs text-gray-400">{formatTime(lastMsg.timestamp)}</span>}
                </div>
                {lastMsg && (
                  <p className={`text-xs mt-0.5 truncate ${unread > 0 ? 'text-gray-800 font-medium' : 'text-gray-500'}`}>
                    {lastMsg.senderId === user.id ? 'You: ' : ''}{lastMsg.content}
                  </p>
                )}
              </div>
              {unread > 0 && (
                <span className="w-5 h-5 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center flex-shrink-0">
                  {unread}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  const ChatView = () => {
    if (!activeConv) {
      return (
        <div className="flex-1 flex items-center justify-center text-center p-8">
          <div>
            <MessageSquare className="w-16 h-16 text-gray-200 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-500 mb-1">Select a conversation</h3>
            <p className="text-sm text-gray-400">Choose a conversation from the left to start messaging.</p>
          </div>
        </div>
      );
    }

    const other = getOther(activeConv);

    return (
      <div className="flex flex-col h-full">
        {/* Chat header */}
        <div className="p-4 border-b bg-white flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileView('list')}
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
            {other.name.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-sm">{other.name}</p>
            <p className="text-xs text-green-500">Active</p>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
          {activeConv.messages.map(msg => {
            const isMe = msg.senderId === user.id;
            return (
              <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[75%] ${isMe ? 'items-end' : 'items-start'} flex flex-col gap-1`}>
                  <div className={`px-4 py-2.5 rounded-2xl text-sm ${isMe ? 'bg-blue-600 text-white rounded-br-sm' : 'bg-white text-gray-800 rounded-bl-sm shadow-sm border'}`}>
                    {msg.content}
                  </div>
                  <span className="text-xs text-gray-400">{formatTime(msg.timestamp)}</span>
                </div>
              </div>
            );
          })}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSend} className="p-4 border-t bg-white flex gap-2">
          <Input
            value={newMessage}
            onChange={e => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1"
            autoFocus
          />
          <Button type="submit" disabled={!newMessage.trim()} className="bg-blue-600 hover:bg-blue-700">
            <Send className="w-4 h-4" />
          </Button>
        </form>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Messages</h1>
        <div className="bg-white rounded-xl border shadow-sm overflow-hidden" style={{ height: '600px' }}>
          <div className="flex h-full">
            {/* Sidebar */}
            <div className={`w-full md:w-80 border-r flex-shrink-0 flex flex-col ${mobileView === 'chat' ? 'hidden md:flex' : 'flex'}`}>
              <ConversationList />
            </div>
            {/* Chat */}
            <div className={`flex-1 flex flex-col ${mobileView === 'list' ? 'hidden md:flex' : 'flex'}`}>
              <ChatView />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
