import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, Check, X, AlertTriangle, Info, CheckCircle, Clock, Settings, Filter } from 'lucide-react';

const Notifications = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const [notifications, setNotifications] = useState([
    {
      id: 'NOT-001',
      type: 'order',
      title: 'New Order Received',
      message: 'FreshMart Stores placed an order for 100kg of premium rice',
      timestamp: '2 minutes ago',
      read: false,
      priority: 'high',
      actionRequired: true
    },
    {
      id: 'NOT-002',
      type: 'weather',
      title: 'Weather Alert',
      message: 'Heavy rainfall expected in your area tomorrow. Consider protecting your crops.',
      timestamp: '1 hour ago',
      read: false,
      priority: 'high',
      actionRequired: true
    },
    {
      id: 'NOT-003',
      type: 'price',
      title: 'Price Update',
      message: 'Rice prices increased by 8% in Lagos market',
      timestamp: '3 hours ago',
      read: true,
      priority: 'medium',
      actionRequired: false
    },
    {
      id: 'NOT-004',
      type: 'payment',
      title: 'Payment Received',
      message: 'Payment of ₦45,000 received from FreshMart Stores',
      timestamp: '5 hours ago',
      read: true,
      priority: 'low',
      actionRequired: false
    },
    {
      id: 'NOT-005',
      type: 'service',
      title: 'Service Reminder',
      message: 'Scheduled pesticide application for tomato field tomorrow at 8:00 AM',
      timestamp: '1 day ago',
      read: false,
      priority: 'medium',
      actionRequired: true
    },
    {
      id: 'NOT-006',
      type: 'cooperative',
      title: 'Cooperative Meeting',
      message: 'Lagos Rice Farmers Cooperative meeting scheduled for January 25th',
      timestamp: '2 days ago',
      read: true,
      priority: 'low',
      actionRequired: false
    },
    {
      id: 'NOT-007',
      type: 'training',
      title: 'Training Opportunity',
      message: 'New course available: Modern Rice Farming Techniques',
      timestamp: '3 days ago',
      read: false,
      priority: 'low',
      actionRequired: false
    },
    {
      id: 'NOT-008',
      type: 'system',
      title: 'System Update',
      message: 'Agrisphere platform will undergo maintenance on January 20th from 2-4 AM',
      timestamp: '1 week ago',
      read: true,
      priority: 'low',
      actionRequired: false
    }
  ]);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'order':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'weather':
        return <AlertTriangle className="w-5 h-5 text-yellow-500" />;
      case 'price':
        return <Info className="w-5 h-5 text-blue-500" />;
      case 'payment':
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case 'service':
        return <Clock className="w-5 h-5 text-purple-500" />;
      case 'cooperative':
        return <Info className="w-5 h-5 text-blue-500" />;
      case 'training':
        return <Info className="w-5 h-5 text-indigo-500" />;
      case 'system':
        return <Settings className="w-5 h-5 text-gray-500" />;
      default:
        return <Bell className="w-5 h-5 text-gray-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-l-red-500';
      case 'medium':
        return 'border-l-yellow-500';
      case 'low':
        return 'border-l-green-500';
      default:
        return 'border-l-gray-300';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'order':
        return 'bg-green-100 text-green-700';
      case 'weather':
        return 'bg-yellow-100 text-yellow-700';
      case 'price':
        return 'bg-blue-100 text-blue-700';
      case 'payment':
        return 'bg-green-100 text-green-700';
      case 'service':
        return 'bg-purple-100 text-purple-700';
      case 'cooperative':
        return 'bg-blue-100 text-blue-700';
      case 'training':
        return 'bg-indigo-100 text-indigo-700';
      case 'system':
        return 'bg-gray-100 text-gray-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(notifications.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notif => ({ ...notif, read: true })));
  };

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter(notif => notif.id !== id));
  };

  const handleAcceptOrder = (notificationId: string) => {
    // Mark notification as read and navigate to order management
    markAsRead(notificationId);
    navigate('/farmer/order-management');
  };

  const handleViewOrderDetails = (notificationId: string) => {
    // Mark notification as read and navigate to order details
    markAsRead(notificationId);
    navigate('/farmer/order-management');
  };

  const handleViewWeatherDetails = (notificationId: string) => {
    // Mark notification as read and show weather details
    markAsRead(notificationId);
    // In a real app, this would open a weather modal or navigate to weather page
    alert('Weather details: Heavy rainfall expected tomorrow. Protect your crops and ensure proper drainage.');
  };

  const handleConfirmSchedule = (notificationId: string) => {
    // Mark notification as read and confirm the schedule
    markAsRead(notificationId);
    alert('Schedule confirmed! Pesticide application confirmed for tomorrow at 8:00 AM.');
  };

  const handleReschedule = (notificationId: string) => {
    // Mark notification as read and open reschedule modal
    markAsRead(notificationId);
    const newDate = prompt('Enter new date (YYYY-MM-DD):');
    const newTime = prompt('Enter new time (HH:MM AM/PM):');
    if (newDate && newTime) {
      alert(`Service rescheduled to ${newDate} at ${newTime}`);
    }
  };

  const handleNotificationSettings = () => {
    navigate('/farmer/profile-settings');
  };
  const filteredNotifications = notifications.filter(notif => {
    if (filter === 'all') return true;
    if (filter === 'unread') return !notif.read;
    if (filter === 'action_required') return notif.actionRequired;
    return notif.type === filter;
  });

  const unreadCount = notifications.filter(n => !n.read).length;
  const actionRequiredCount = notifications.filter(n => n.actionRequired && !n.read).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl p-6 shadow-sm border">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Notifications</h1>
            <p className="text-gray-600">Stay updated with important alerts and messages</p>
          </div>
          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <button
              onClick={markAllAsRead}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
            >
              Mark All Read
            </button>
            <button 
              onClick={handleNotificationSettings}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
            >
              <Settings className="w-4 h-4 inline mr-2" />
              Settings
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-blue-600">Total Notifications</p>
                <p className="text-2xl font-bold text-blue-700">{notifications.length}</p>
              </div>
              <Bell className="w-8 h-8 text-blue-500" />
            </div>
          </div>
          <div className="bg-red-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-red-600">Unread</p>
                <p className="text-2xl font-bold text-red-700">{unreadCount}</p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-500" />
            </div>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-yellow-600">Action Required</p>
                <p className="text-2xl font-bold text-yellow-700">{actionRequiredCount}</p>
              </div>
              <Clock className="w-8 h-8 text-yellow-500" />
            </div>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-green-600">Completed</p>
                <p className="text-2xl font-bold text-green-700">{notifications.length - unreadCount}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              filter === 'all'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            All ({notifications.length})
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              filter === 'unread'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Unread ({unreadCount})
          </button>
          <button
            onClick={() => setFilter('action_required')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              filter === 'action_required'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Action Required ({actionRequiredCount})
          </button>
          <button
            onClick={() => setFilter('order')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              filter === 'order'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Orders
          </button>
          <button
            onClick={() => setFilter('weather')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              filter === 'weather'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Weather
          </button>
          <button
            onClick={() => setFilter('price')}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${
              filter === 'price'
                ? 'bg-green-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Prices
          </button>
        </div>
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <div className="bg-white rounded-xl p-8 shadow-sm border text-center">
            <Bell className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No notifications found</h3>
            <p className="text-gray-500">
              {filter === 'all' 
                ? "You're all caught up! No notifications to show."
                : `No ${filter.replace('_', ' ')} notifications found.`
              }
            </p>
          </div>
        ) : (
          filteredNotifications.map(notification => (
            <div
              key={notification.id}
              className={`bg-white rounded-xl p-4 shadow-sm border-l-4 ${getPriorityColor(notification.priority)} ${
                !notification.read ? 'bg-blue-50' : ''
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <div className="mt-1">
                    {getNotificationIcon(notification.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className={`font-medium ${!notification.read ? 'text-gray-900' : 'text-gray-700'}`}>
                        {notification.title}
                      </h3>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getTypeColor(notification.type)}`}>
                        {notification.type.replace('_', ' ')}
                      </span>
                      {notification.actionRequired && (
                        <span className="px-2 py-1 bg-red-100 text-red-700 rounded text-xs font-medium">
                          Action Required
                        </span>
                      )}
                      {!notification.read && (
                        <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      )}
                    </div>
                    <p className={`text-sm ${!notification.read ? 'text-gray-700' : 'text-gray-600'} mb-2`}>
                      {notification.message}
                    </p>
                    <p className="text-xs text-gray-500">{notification.timestamp}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2 ml-4">
                  {!notification.read && (
                    <button
                      onClick={() => markAsRead(notification.id)}
                      className="p-1 hover:bg-gray-100 rounded transition-colors"
                      title="Mark as read"
                    >
                      <Check className="w-4 h-4 text-gray-600" />
                    </button>
                  )}
                  <button
                    onClick={() => deleteNotification(notification.id)}
                    className="p-1 hover:bg-gray-100 rounded transition-colors"
                    title="Delete notification"
                  >
                    <X className="w-4 h-4 text-gray-600" />
                  </button>
                </div>
              </div>
              
              {notification.actionRequired && !notification.read && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <div className="flex space-x-2">
                    {notification.type === 'order' && (
                      <>
                        <button 
                          onClick={() => handleAcceptOrder(notification.id)}
                          className="px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700 transition-colors"
                        >
                          Accept Order
                        </button>
                        <button 
                          onClick={() => handleViewOrderDetails(notification.id)}
                          className="px-3 py-1 border border-gray-300 text-gray-700 rounded text-sm hover:bg-gray-50 transition-colors"
                        >
                          View Details
                        </button>
                      </>
                    )}
                    {notification.type === 'weather' && (
                      <button 
                        onClick={() => handleViewWeatherDetails(notification.id)}
                        className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors"
                      >
                        View Weather Details
                      </button>
                    )}
                    {notification.type === 'service' && (
                      <>
                        <button 
                          onClick={() => handleConfirmSchedule(notification.id)}
                          className="px-3 py-1 bg-purple-600 text-white rounded text-sm hover:bg-purple-700 transition-colors"
                        >
                          Confirm Schedule
                        </button>
                        <button 
                          onClick={() => handleReschedule(notification.id)}
                          className="px-3 py-1 border border-gray-300 text-gray-700 rounded text-sm hover:bg-gray-50 transition-colors"
                        >
                          Reschedule
                        </button>
                      </>
                    )}
                  </div>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Notifications;