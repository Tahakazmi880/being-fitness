"use client";

import { Box, Button, Flex, Grid, Stack, Text, Select, Switch, Input, NumberInput } from "@chakra-ui/react";
import { DashboardShell } from "@/components/dashboard-shell";
import { SectionCard } from "@/components/dashboard-page-parts";
import { useState, useEffect } from "react";

interface UserSettings {
  units: {
    weight: "kg" | "lbs";
    height: "cm" | "ft";
    distance: "km" | "miles";
  };
  notifications: {
    workoutReminders: boolean;
    mealReminders: boolean;
    goalUpdates: boolean;
    weeklyReports: boolean;
  };
  privacy: {
    profileVisibility: "public" | "friends" | "private";
    showProgress: boolean;
    showStats: boolean;
  };
  goals: {
    weeklyWorkoutTarget: number;
    dailyCalorieTarget: number;
    weeklyWeightChange: number;
  };
}

export default function SettingsPage() {
  const [settings, setSettings] = useState<UserSettings>({
    units: {
      weight: "kg",
      height: "cm",
      distance: "km",
    },
    notifications: {
      workoutReminders: true,
      mealReminders: false,
      goalUpdates: true,
      weeklyReports: true,
    },
    privacy: {
      profileVisibility: "public",
      showProgress: true,
      showStats: true,
    },
    goals: {
      weeklyWorkoutTarget: 3,
      dailyCalorieTarget: 2000,
      weeklyWeightChange: 0.5,
    },
  });

  const [loading, setLoading] = useState(false);
  const toast = ();

  useEffect(() => {
    // Load user settings from API
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const response = await fetch("/api/settings");
      if (response.ok) {
        const data = await response.json();
        setSettings(data.settings);
      }
    } catch (error) {
      console.error("Failed to load settings");
      toast({
        title: "Error",
        description: "Failed to load settings",
        status: "error",
      });
    }
  };

  const updateSetting = (category: keyof UserSettings, key: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [key]: value,
      },
    }));
  };

  const saveSettings = async () => {
    setLoading(true);
    try {
      const response = await fetch("/api/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(settings),
      });

      if (response.ok) {
        toast({
          title: "Success",
          description: "Settings saved successfully",
          status: "success",
        });
      } else {
        const error = await response.json();
        throw new Error(error.error || "Failed to save settings");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: error instanceof Error ? error.message : "Failed to save settings",
        status: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardShell active="settings">
      <Stack gap="16px">
        <Box>
          <Text color="#111827" fontSize="20px" fontWeight="700" mb="2">Settings</Text>
          <Text color="#9ca3af" fontSize="12px">Customize your fitness experience</Text>
        </Box>

        <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap="16px">
          {/* Units */}
          <SectionCard>
            <Text color="#111827" fontSize="16px" fontWeight="700" mb="4">Units & Measurements</Text>

            <Stack gap="4">
              <Box>
                <Text color="#111827" fontSize="12px" fontWeight="600" mb="2">Weight Unit</Text>
                <Select
                  value={settings.units.weight}
                  onChange={(e) => updateSetting("units", "weight", e.target.value)}
                  bg="#f8fafc"
                  borderColor="#e5e7eb"
                >
                  <option value="kg">Kilograms (kg)</option>
                  <option value="lbs">Pounds (lbs)</option>
                </Select>
              </Box>

              <Box>
                <Text color="#111827" fontSize="12px" fontWeight="600" mb="2">Height Unit</Text>
                <Select
                  value={settings.units.height}
                  onChange={(e) => updateSetting("units", "height", e.target.value)}
                  bg="#f8fafc"
                  borderColor="#e5e7eb"
                >
                  <option value="cm">Centimeters (cm)</option>
                  <option value="ft">Feet & Inches (ft)</option>
                </Select>
              </Box>

              <Box>
                <Text color="#111827" fontSize="12px" fontWeight="600" mb="2">Distance Unit</Text>
                <Select
                  value={settings.units.distance}
                  onChange={(e) => updateSetting("units", "distance", e.target.value)}
                  bg="#f8fafc"
                  borderColor="#e5e7eb"
                >
                  <option value="km">Kilometers (km)</option>
                  <option value="miles">Miles</option>
                </Select>
              </Box>
            </Stack>
          </SectionCard>

          {/* Notifications */}
          <SectionCard>
            <Text color="#111827" fontSize="16px" fontWeight="700" mb="4">Notifications</Text>

            <Stack gap="4">
              <Flex justify="space-between" align="center">
                <Box>
                  <Text color="#111827" fontSize="12px" fontWeight="600">Workout Reminders</Text>
                  <Text color="#9ca3af" fontSize="10px">Get reminded to complete your workouts</Text>
                </Box>
                <Switch
                  checked={settings.notifications.workoutReminders}
                  onCheckedChange={(e) => updateSetting("notifications", "workoutReminders", e.checked)}
                  colorScheme="red"
                />
              </Flex>

              <Flex justify="space-between" align="center">
                <Box>
                  <Text color="#111827" fontSize="12px" fontWeight="600">Meal Reminders</Text>
                  <Text color="#9ca3af" fontSize="10px">Reminders for meal times</Text>
                </Box>
                <Switch
                  checked={settings.notifications.mealReminders}
                  onCheckedChange={(e) => updateSetting("notifications", "mealReminders", e.checked)}
                  colorScheme="red"
                />
              </Flex>

              <Flex justify="space-between" align="center">
                <Box>
                  <Text color="#111827" fontSize="12px" fontWeight="600">Goal Updates</Text>
                  <Text color="#9ca3af" fontSize="10px">Notifications when goals are achieved</Text>
                </Box>
                <Switch
                  checked={settings.notifications.goalUpdates}
                  onCheckedChange={(e) => updateSetting("notifications", "goalUpdates", e.checked)}
                  colorScheme="red"
                />
              </Flex>

              <Flex justify="space-between" align="center">
                <Box>
                  <Text color="#111827" fontSize="12px" fontWeight="600">Weekly Reports</Text>
                  <Text color="#9ca3af" fontSize="10px">Weekly progress summaries</Text>
                </Box>
                <Switch
                  checked={settings.notifications.weeklyReports}
                  onCheckedChange={(e) => updateSetting("notifications", "weeklyReports", e.checked)}
                  colorScheme="red"
                />
              </Flex>
            </Stack>
          </SectionCard>

          {/* Privacy */}
          <SectionCard>
            <Text color="#111827" fontSize="16px" fontWeight="700" mb="4">Privacy & Visibility</Text>

            <Stack gap="4">
              <Box>
                <Text color="#111827" fontSize="12px" fontWeight="600" mb="2">Profile Visibility</Text>
                <Select
                  value={settings.privacy.profileVisibility}
                  onChange={(e) => updateSetting("privacy", "profileVisibility", e.target.value)}
                  bg="#f8fafc"
                  borderColor="#e5e7eb"
                >
                  <option value="public">Public</option>
                  <option value="friends">Friends Only</option>
                  <option value="private">Private</option>
                </Select>
              </Box>

              <Flex justify="space-between" align="center">
                <Box>
                  <Text color="#111827" fontSize="12px" fontWeight="600">Show Progress</Text>
                  <Text color="#9ca3af" fontSize="10px">Display progress charts publicly</Text>
                </Box>
                <Switch
                  checked={settings.privacy.showProgress}
                  onCheckedChange={(e) => updateSetting("privacy", "showProgress", e.checked)}
                  colorScheme="red"
                />
              </Flex>

              <Flex justify="space-between" align="center">
                <Box>
                  <Text color="#111827" fontSize="12px" fontWeight="600">Show Statistics</Text>
                  <Text color="#9ca3af" fontSize="10px">Display workout stats publicly</Text>
                </Box>
                <Switch
                  checked={settings.privacy.showStats}
                  onCheckedChange={(e) => updateSetting("privacy", "showStats", e.checked)}
                  colorScheme="red"
                />
              </Flex>
            </Stack>
          </SectionCard>

          {/* Goals & Targets */}
          <SectionCard>
            <Text color="#111827" fontSize="16px" fontWeight="700" mb="4">Goals & Targets</Text>

            <Stack gap="4">
              <Box>
                <Text color="#111827" fontSize="12px" fontWeight="600" mb="2">Weekly Workout Target</Text>
                <NumberInput
                  value={settings.goals.weeklyWorkoutTarget}
                  onChange={(_, value) => updateSetting("goals", "weeklyWorkoutTarget", value)}
                  min={1}
                  max={7}
                >
                  <NumberInput.Field bg="#f8fafc" borderColor="#e5e7eb" />
                </NumberInput>
                <Text color="#9ca3af" fontSize="10px" mt="1">Workouts per week</Text>
              </Box>

              <Box>
                <Text color="#111827" fontSize="12px" fontWeight="600" mb="2">Daily Calorie Target</Text>
                <NumberInput
                  value={settings.goals.dailyCalorieTarget}
                  onChange={(_, value) => updateSetting("goals", "dailyCalorieTarget", value)}
                  min={1000}
                  max={5000}
                >
                  <NumberInput.Field bg="#f8fafc" borderColor="#e5e7eb" />
                </NumberInput>
                <Text color="#9ca3af" fontSize="10px" mt="1">Calories per day</Text>
              </Box>

              <Box>
                <Text color="#111827" fontSize="12px" fontWeight="600" mb="2">Weekly Weight Change</Text>
                <NumberInput
                  value={settings.goals.weeklyWeightChange}
                  onChange={(_, value) => updateSetting("goals", "weeklyWeightChange", value)}
                  min={0}
                  max={2}
                  precision={1}
                  step={0.1}
                >
                  <NumberInput.Field bg="#f8fafc" borderColor="#e5e7eb" />
                </NumberInput>
                <Text color="#9ca3af" fontSize="10px" mt="1">{settings.units.weight} per week</Text>
              </Box>
            </Stack>
          </SectionCard>
        </Grid>

        <Flex justify="end">
          <Button
            colorScheme="red"
            onClick={saveSettings}
            isLoading={loading}
            loadingText="Saving..."
          >
            Save Settings
          </Button>
        </Flex>
      </Stack>
    </DashboardShell>
  );
}