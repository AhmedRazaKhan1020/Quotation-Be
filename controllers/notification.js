// POST /api/notifications
export const createNotification = async (req, res) => {
  try {
    const { userId, name, content, type, route } = req.body;

    if (!userId || !name) {
      return res.status(400).json({ message: "userId and name are required" });
    }

    const notification = await prisma.notification.create({
      data: {
        userId,
        title: `New submission from ${name}`,
        content: content || `${name} submitted a new form.`,
        type: type || "default",
        route: route || null,
        date: new Date(),
        time: new Date(),
      },
    });

    return res.status(201).json({ message: "Notification created", notification });
  } catch (error) {
    return res.status(500).json({ message: "Error creating notification", error });
  }
};
