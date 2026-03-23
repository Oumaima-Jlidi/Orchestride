import { create } from 'zustand';
import { MOCK_NOTIFICATIONS, type Notification } from '@/data/mock';

interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (n: Omit<Notification, 'id'>) => void;
  markAsRead: (id: string) => void;
  markAllRead: () => void;
  deleteNotification: (id: string) => void;
}

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: MOCK_NOTIFICATIONS,
  unreadCount: MOCK_NOTIFICATIONS.filter(n => !n.read).length,
  addNotification: (n) => set(state => {
    const newN = { ...n, id: Date.now().toString() };
    return { notifications: [newN, ...state.notifications], unreadCount: state.unreadCount + (n.read ? 0 : 1) };
  }),
  markAsRead: (id) => set(state => ({
    notifications: state.notifications.map(n => n.id === id ? { ...n, read: true } : n),
    unreadCount: Math.max(0, state.unreadCount - (state.notifications.find(n => n.id === id && !n.read) ? 1 : 0)),
  })),
  markAllRead: () => set(state => ({
    notifications: state.notifications.map(n => ({ ...n, read: true })),
    unreadCount: 0,
  })),
  deleteNotification: (id) => set(state => ({
    notifications: state.notifications.filter(n => n.id !== id),
    unreadCount: state.unreadCount - (state.notifications.find(n => n.id === id && !n.read) ? 1 : 0),
  })),
}));
