const Notification = require('../models/Notification');

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('New client connected:', socket.id);

    // Join user-specific room
    socket.on('join', (userId) => {
      socket.join(userId);
      console.log(`User ${userId} joined their room`);
    });

    // Send notification to specific user
    socket.on('sendNotification', async (data) => {
      try {
        const notification = await Notification.create({
          user: data.userId,
          title: data.title,
          message: data.message,
          type: data.type || 'info',
          link: data.link || '',
        });
        io.to(data.userId).emit('newNotification', notification);
      } catch (error) {
        console.error('Socket notification error:', error);
      }
    });

    // Mark notification as read
    socket.on('markRead', async (notificationId) => {
      try {
        await Notification.findByIdAndUpdate(notificationId, { isRead: true });
        socket.emit('notificationRead', notificationId);
      } catch (error) {
        console.error('Mark read error:', error);
      }
    });

    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id);
    });
  });
};
