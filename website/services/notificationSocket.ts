import { io, Socket } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

class NotificationSocketService {
  private socket: Socket | null = null;
  private userId: number | null = null;
  private listeners: Map<string, Set<Function>> = new Map();

  /**
   * Connect to WebSocket server
   */
  connect(userId: number) {
    if (this.socket?.connected && this.userId === userId) {
      console.log('Already connected to notification socket');
      return;
    }

    this.userId = userId;

    // Create socket connection
    this.socket = io(`${SOCKET_URL}/notifications`, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionAttempts: 5,
    });

    // Connection events
    this.socket.on('connect', () => {
      console.log('Connected to notification socket');
      // Register user
      this.socket?.emit('register', { userId });
    });

    this.socket.on('disconnect', () => {
      console.log('Disconnected from notification socket');
    });

    this.socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
    });

    // Listen for notifications
    this.socket.on('notification', (notification) => {
      console.log('Received notification:', notification);
      this.emit('notification', notification);
    });

    // Listen for unread count updates
    this.socket.on('unreadCount', (data) => {
      console.log('Unread count updated:', data.count);
      this.emit('unreadCount', data.count);
    });

    // Listen for broadcasts
    this.socket.on('broadcast', (notification) => {
      console.log('Received broadcast:', notification);
      this.emit('broadcast', notification);
    });
  }

  /**
   * Disconnect from WebSocket server
   */
  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
      this.userId = null;
      this.listeners.clear();
    }
  }

  /**
   * Get notifications via WebSocket
   */
  getNotifications(userId: number, limit: number = 50) {
    if (!this.socket?.connected) {
      console.error('Socket not connected');
      return;
    }

    this.socket.emit('getNotifications', { userId, limit }, (response: any) => {
      if (response.success) {
        this.emit('notificationsList', response.data);
      }
    });
  }

  /**
   * Mark notification as read via WebSocket
   */
  markAsRead(notificationId: number, userId: number) {
    if (!this.socket?.connected) {
      console.error('Socket not connected');
      return;
    }

    this.socket.emit('markAsRead', { notificationId, userId }, (response: any) => {
      if (response.success) {
        this.emit('notificationRead', notificationId);
      }
    });
  }

  /**
   * Mark all notifications as read via WebSocket
   */
  markAllAsRead(userId: number) {
    if (!this.socket?.connected) {
      console.error('Socket not connected');
      return;
    }

    this.socket.emit('markAllAsRead', { userId }, (response: any) => {
      if (response.success) {
        this.emit('allNotificationsRead', response.count);
      }
    });
  }

  /**
   * Subscribe to events
   */
  on(event: string, callback: Function) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);
  }

  /**
   * Unsubscribe from events
   */
  off(event: string, callback: Function) {
    const eventListeners = this.listeners.get(event);
    if (eventListeners) {
      eventListeners.delete(callback);
    }
  }

  /**
   * Emit event to listeners
   */
  private emit(event: string, data: any) {
    const eventListeners = this.listeners.get(event);
    if (eventListeners) {
      eventListeners.forEach((callback) => callback(data));
    }
  }

  /**
   * Check if connected
   */
  isConnected(): boolean {
    return this.socket?.connected || false;
  }

  /**
   * Get current user ID
   */
  getCurrentUserId(): number | null {
    return this.userId;
  }
}

// Export singleton instance
export const notificationSocket = new NotificationSocketService();
export default notificationSocket;
