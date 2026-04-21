"use client";

import { Box, Button, Flex, Stack, Text, Badge, Spinner, Alert, AlertIcon } from "@chakra-ui/react";
import { DashboardShell } from "@/components/dashboard-shell";
import { SectionCard } from "@/components/dashboard-page-parts";
import { useEffect, useState } from "react";

interface Notification {
  _id: string;
  type: string;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
  data?: any;
}

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [loading, setLoading] = useState(true);
  const [markingRead, setMarkingRead] = useState(false);
  const toast = ();

  useEffect(() => {
    fetchNotifications();
  }, []);

  const fetchNotifications = async () => {
    try {
      const response = await fetch("/api/notifications");
      if (!response.ok) throw new Error("Failed to fetch notifications");
      const data = await response.json();
      setNotifications(data.notifications);
    } catch (error) {
      toast({ title: "Error", description: "Failed to load notifications", status: "error" });
    } finally {
      setLoading(false);
    }
  };

  const markAsRead = async (id: string) => {
    try {
      const response = await fetch(`/api/notifications/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ read: true }),
      });

      if (!response.ok) throw new Error("Failed to mark as read");

      setNotifications(prev =>
        prev.map(notif =>
          notif._id === id ? { ...notif, read: true } : notif
        )
      );
    } catch (error) {
      toast({ title: "Error", description: "Failed to mark notification as read", status: "error" });
    }
  };

  const markAllAsRead = async () => {
    setMarkingRead(true);
    try {
      const response = await fetch("/api/notifications", {
        method: "PATCH",
      });

      if (!response.ok) throw new Error("Failed to mark all as read");

      setNotifications(prev =>
        prev.map(notif => ({ ...notif, read: true }))
      );

      toast({ title: "Success", description: "All notifications marked as read", status: "success" });
    } catch (error) {
      toast({ title: "Error", description: "Failed to mark all notifications as read", status: "error" });
    } finally {
      setMarkingRead(false);
    }
  };

  const deleteNotification = async (id: string) => {
    try {
      const response = await fetch(`/api/notifications/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete notification");

      setNotifications(prev => prev.filter(notif => notif._id !== id));
      toast({ title: "Success", description: "Notification deleted", status: "success" });
    } catch (error) {
      toast({ title: "Error", description: "Failed to delete notification", status: "error" });
    }
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "workout_completed": return "💪";
      case "goal_achieved": return "🏆";
      case "new_follower": return "👥";
      case "forum_response": return "💬";
      case "reminder": return "⏰";
      default: return "📢";
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  if (loading) {
    return (
      <DashboardShell active="notifications">
        <Flex justify="center" align="center" h="400px">
          <Spinner size="xl" color="#ef4444" />
        </Flex>
      </DashboardShell>
    );
  }

  return (
    <DashboardShell active="notifications">
      <Stack gap="16px">
        <Flex justify="space-between" align="center">
          <Box>
            <Text color="#111827" fontSize="20px" fontWeight="700">Notifications</Text>
            <Text color="#9ca3af" fontSize="12px">
              {unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}
            </Text>
          </Box>
          {unreadCount > 0 && (
            <Button
              colorScheme="red"
              variant="outline"
              onClick={markAllAsRead}
              isLoading={markingRead}
              loadingText="Marking..."
            >
              Mark All as Read
            </Button>
          )}
        </Flex>

        {notifications.length === 0 ? (
          <SectionCard>
            <Flex direction="column" align="center" py="12">
              <Text fontSize="48px" mb="4">📭</Text>
              <Text color="#111827" fontSize="16px" fontWeight="600" mb="2">No notifications yet</Text>
              <Text color="#9ca3af" fontSize="12px" textAlign="center">
                When you complete workouts, achieve goals, or receive updates,<br />
                you'll see them here.
              </Text>
            </Flex>
          </SectionCard>
        ) : (
          <Stack gap="8px">
            {notifications.map((notification) => (
              <SectionCard key={notification._id} p="4">
                <Flex gap="4" align="start">
                  <Text fontSize="24px">{getNotificationIcon(notification.type)}</Text>

                  <Box flex="1">
                    <Flex justify="space-between" align="start" mb="2">
                      <Box>
                        <Text color="#111827" fontSize="14px" fontWeight="600" mb="1">
                          {notification.title}
                        </Text>
                        <Text color="#9ca3af" fontSize="12px">
                          {notification.message}
                        </Text>
                      </Box>

                      <Stack gap="2" align="end">
                        {!notification.read && (
                          <Badge bg="#ef4444" color="white" px="2" py="1" fontSize="10px" rounded="full">
                            New
                          </Badge>
                        )}
                        <Text color="#9ca3af" fontSize="10px">
                          {new Date(notification.createdAt).toLocaleDateString()}
                        </Text>
                      </Stack>
                    </Flex>

                    <Flex gap="2" mt="3">
                      {!notification.read && (
                        <Button
                          size="xs"
                          colorScheme="blue"
                          variant="outline"
                          onClick={() => markAsRead(notification._id)}
                        >
                          Mark as Read
                        </Button>
                      )}
                      <Button
                        size="xs"
                        colorScheme="red"
                        variant="outline"
                        onClick={() => deleteNotification(notification._id)}
                      >
                        Delete
                      </Button>
                    </Flex>
                  </Box>
                </Flex>
              </SectionCard>
            ))}
          </Stack>
        )}
      </Stack>
    </DashboardShell>
  );
}