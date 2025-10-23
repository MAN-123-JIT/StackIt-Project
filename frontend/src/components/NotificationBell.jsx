import React, { useEffect, useState } from 'react';
import { Bell } from 'lucide-react';
import API from '../api';

const NotificationBell = () => {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  const fetchNotifications = async () => {
    try {
      const res = await API.get('/notifications');
      setNotifications(res.data);
    } catch (err) {
      console.error('Failed to fetch notifications');
    }
  };

  const markAsRead = async () => {
    try {
      await API.post('/notifications/read');
    } catch (err) {}
  };

  useEffect(() => {
    fetchNotifications();
  }, []);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const toggleDropdown = async () => {
    setOpen(!open);
    if (!open) await markAsRead();
  };

  return (
    <div className="relative">
      <button onClick={toggleDropdown} className="relative">
        <Bell className="w-6 h-6" />
        {unreadCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-1">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-64 bg-white text-black rounded shadow-lg z-10">
          <ul className="divide-y max-h-64 overflow-y-auto">
            {notifications.map((note) => (
              <li key={note._id} className="p-2 text-sm">
                {note.message}
              </li>
            ))}
            {notifications.length === 0 && <li className="p-2 text-sm text-gray-500">No notifications</li>}
          </ul>
        </div>
      )}
    </div>
  );
};

export default NotificationBell;
