import React, { useState } from 'react';
import { MessageSquare, Send, Phone, Video, MoreVertical, Search, Users, User, Paperclip, Smile } from 'lucide-react';

const Chat = () => {
  const [selectedChat, setSelectedChat] = useState('CHAT-001');
  const [message, setMessage] = useState('');

  const conversations = [
    {
      id: 'CHAT-001',
      name: 'Dr. Adebayo Ogundimu',
      role: 'Agricultural Expert',
      avatar: '/istockphoto-1137103801-612x612.jpg',
      timestamp: '2 min ago',
      unread: 0,
      online: true,
      type: 'expert'
    },
    {
      id: 'CHAT-002',
      name: 'FreshMart Stores',
      role: 'Buyer',
      avatar: '/istockphoto-1644238002-612x612.jpg',
      timestamp: '15 min ago',
      unread: 2,
      online: false,
      type: 'buyer'
    },
    {
      id: 'CHAT-003',
      name: 'Lagos Rice Farmers Group',
      role: 'Cooperative',
      avatar: 'https://images.pexels.com/photos/5490778/pexels-photo-5490778.jpeg',
      lastMessage: 'Meeting scheduled for next week',
      timestamp: '1 hour ago',
      unread: 5,
      online: true,
      type: 'group'
    },
    {
      id: 'CHAT-004',
      name: 'AgriSeeds Ltd',
      role: 'Supplier',
      avatar: 'https://images.pexels.com/photos/4110251/pexels-photo-4110251.jpeg',
      lastMessage: 'Your seed order has been dispatched',
      timestamp: '3 hours ago',
      unread: 0,
      online: false,
      type: 'supplier'
    }
  ];

  const messages = {
    'CHAT-001': [
      {
        id: 'MSG-001',
        sender: 'other',
        content: 'Hello John! I reviewed the photos you sent of your tomato plants.',
        timestamp: '10:30 AM',
        type: 'text'
      },
      {
        id: 'MSG-002',
        sender: 'me',
        content: 'Thank you Dr. Adebayo. What do you think is causing the yellowing?',
        timestamp: '10:32 AM',
        type: 'text'
      },
      {
        id: 'MSG-003',
        sender: 'other',
        content: 'It looks like early blight. I recommend using an organic copper-based fungicide.',
        timestamp: '10:35 AM',
        type: 'text'
      },
      {
        id: 'MSG-004',
        sender: 'me',
        content: 'Should I remove the affected leaves first?',
        timestamp: '10:37 AM',
        type: 'text'
      },
      {
        id: 'MSG-005',
        sender: 'other',
        content: 'Yes, remove and destroy affected leaves. Also improve air circulation around plants.',
        timestamp: '10:40 AM',
        type: 'text'
      },
      {
        id: 'MSG-006',
        sender: 'other',
        content: 'The organic pesticide should work well for your tomatoes',
        timestamp: '10:42 AM',
        type: 'text'
      }
    ],
    'CHAT-002': [
      {
        id: 'MSG-007',
        sender: 'other',
        content: 'Hi John, we received your rice samples. Quality looks good!',
        timestamp: '9:15 AM',
        type: 'text'
      },
      {
        id: 'MSG-008',
        sender: 'me',
        content: 'Great! Are you ready to place the order?',
        timestamp: '9:20 AM',
        type: 'text'
      },
      {
        id: 'MSG-009',
        sender: 'other',
        content: 'Yes, we need 500kg. When can you deliver?',
        timestamp: '9:25 AM',
        type: 'text'
      },
      {
        id: 'MSG-010',
        sender: 'other',
        content: 'When can you deliver the rice order?',
        timestamp: '9:30 AM',
        type: 'text'
      }
    ]
  };

  const currentMessages = messages[selectedChat] || [];
  const currentChat = conversations.find(c => c.id === selectedChat);

  const sendMessage = () => {
    if (message.trim()) {
      // In a real app, this would send the message to the backend
      setMessage('');
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'expert':
        return 'bg-blue-100 text-blue-700';
      case 'buyer':
        return 'bg-green-100 text-green-700';
      case 'supplier':
        return 'bg-purple-100 text-purple-700';
      case 'group':
        return 'bg-yellow-100 text-yellow-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'group':
        return <Users className="w-4 h-4" />;
      default:
        return <User className="w-4 h-4" />;
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] bg-white rounded-xl shadow-sm border overflow-hidden">
      <div className="flex h-full">
        {/* Conversations List */}
        <div className="w-1/3 border-r border-gray-200 flex flex-col">
          {/* Header */}
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Messages</h2>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search conversations..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-sm"
              />
            </div>
          </div>

          {/* Conversations */}
          <div className="flex-1 overflow-y-auto">
            {conversations.map(conversation => (
              <div
                key={conversation.id}
                onClick={() => setSelectedChat(conversation.id)}
                className={`p-4 border-b border-gray-100 cursor-pointer hover:bg-gray-50 transition-colors ${
                  selectedChat === conversation.id ? 'bg-green-50 border-r-2 border-green-500' : ''
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <img
                      src={conversation.avatar}
                      alt={conversation.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    {conversation.online && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-medium text-gray-900 truncate">{conversation.name}</h3>
                        {getTypeIcon(conversation.type)}
                      </div>
                      <span className="text-xs text-gray-500">{conversation.timestamp}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <p className="text-sm text-gray-600 truncate">{conversation.lastMessage}</p>
                      {conversation.unread > 0 && (
                        <span className="bg-green-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                          {conversation.unread}
                        </span>
                      )}
                    </div>
                    <span className={`inline-block px-2 py-1 rounded text-xs font-medium mt-1 ${getTypeColor(conversation.type)}`}>
                      {conversation.role}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          {currentChat ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b border-gray-200 bg-white">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <img
                        src={currentChat.avatar}
                        alt={currentChat.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                      {currentChat.online && (
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                      )}
                    </div>
                    <div>
                      <h3 className="font-medium text-gray-900">{currentChat.name}</h3>
                      <p className="text-sm text-gray-500">
                        {currentChat.online ? 'Online' : 'Last seen 2 hours ago'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Phone className="w-5 h-5 text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <Video className="w-5 h-5 text-gray-600" />
                    </button>
                    <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                      <MoreVertical className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                {currentMessages.map(msg => (
                  <div
                    key={msg.id}
                    className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                        msg.sender === 'me'
                          ? 'bg-green-500 text-white'
                          : 'bg-white text-gray-900 border border-gray-200'
                      }`}
                    >
                      <p className="text-sm">{msg.content}</p>
                      <p
                        className={`text-xs mt-1 ${
                          msg.sender === 'me' ? 'text-green-100' : 'text-gray-500'
                        }`}
                      >
                        {msg.timestamp}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-gray-200 bg-white">
                <div className="flex items-center space-x-2">
                  <button className="p-2 hover:bg-gray-100 rounded-lg transition-colors">
                    <Paperclip className="w-5 h-5 text-gray-600" />
                  </button>
                  <div className="flex-1 relative">
                    <input
                      type="text"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                      placeholder="Type a message..."
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    />
                    <button className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1 hover:bg-gray-100 rounded transition-colors">
                      <Smile className="w-4 h-4 text-gray-600" />
                    </button>
                  </div>
                  <button
                    onClick={sendMessage}
                    disabled={!message.trim()}
                    className="p-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center bg-gray-50">
              <div className="text-center">
                <MessageSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
                <p className="text-gray-500">Choose a conversation from the list to start messaging</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Chat;