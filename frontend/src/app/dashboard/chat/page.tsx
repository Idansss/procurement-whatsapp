'use client';

import { useState, useEffect } from 'react';
import { PaperAirplaneIcon } from '@heroicons/react/24/solid';
import { useAuthStore } from '@/store/authStore';
import api from '@/lib/api';
import { initSocket } from '@/lib/socket';

export default function ChatPage() {
  const [channels, setChannels] = useState([]);
  const [selectedChannel, setSelectedChannel] = useState<any>(null);
  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState('');
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    loadChannels();
    if (user) {
      const socket = initSocket(user.id, localStorage.getItem('accessToken') || '');
      
      socket.on('new-message', (message: any) => {
        setMessages((prev) => [...prev, message]);
      });

      return () => {
        socket.off('new-message');
      };
    }
  }, [user]);

  const loadChannels = async () => {
    try {
      const response = await api.get('/chat/channels');
      setChannels(response.data);
    } catch (error) {
      console.error('Error loading channels:', error);
    }
  };

  const loadMessages = async (channelId: string) => {
    try {
      const response = await api.get(`/chat/channels/${channelId}/messages`);
      setMessages(response.data.data);
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  };

  const sendMessage = async () => {
    if (!messageText.trim() || !selectedChannel) return;

    try {
      await api.post('/chat/messages', {
        channelId: selectedChannel.id,
        content: messageText,
      });
      setMessageText('');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  return (
    <div className="flex h-[calc(100vh-12rem)] rounded-lg bg-white shadow">
      {/* Channels sidebar */}
      <div className="w-80 border-r border-gray-200">
        <div className="p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Channels</h2>
        </div>
        <div className="overflow-y-auto">
          {channels.map((channel: any) => (
            <button
              key={channel.id}
              onClick={() => {
                setSelectedChannel(channel);
                loadMessages(channel.id);
              }}
              className={`w-full px-4 py-3 text-left hover:bg-gray-50 ${
                selectedChannel?.id === channel.id ? 'bg-primary-50' : ''
              }`}
            >
              <div className="font-medium text-gray-900">{channel.name}</div>
              <div className="text-sm text-gray-500 truncate">
                {channel.description || 'No description'}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat area */}
      <div className="flex flex-1 flex-col">
        {selectedChannel ? (
          <>
            <div className="border-b border-gray-200 p-4">
              <h2 className="text-lg font-semibold text-gray-900">
                {selectedChannel.name}
              </h2>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message: any) => (
                <div
                  key={message.id}
                  className={`flex ${
                    message.senderId === user?.id ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-md rounded-lg px-4 py-2 ${
                      message.senderId === user?.id
                        ? 'bg-primary-600 text-white'
                        : 'bg-gray-200 text-gray-900'
                    }`}
                  >
                    <p>{message.content}</p>
                    <p className="mt-1 text-xs opacity-75">
                      {new Date(message.createdAt).toLocaleTimeString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 p-4">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                  placeholder="Type your message..."
                  className="flex-1 rounded-lg border border-gray-300 px-4 py-2"
                />
                <button
                  onClick={sendMessage}
                  className="rounded-lg bg-primary-600 px-4 py-2 text-white hover:bg-primary-700"
                >
                  <PaperAirplaneIcon className="h-5 w-5" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center text-gray-500">
            Select a channel to start chatting
          </div>
        )}
      </div>
    </div>
  );
}

