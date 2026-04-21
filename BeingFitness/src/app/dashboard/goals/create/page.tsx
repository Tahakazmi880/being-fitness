"use client";

import { Box, Button, Flex, Grid, Stack, Text, Input, NumberInput, Select, Textarea } from "@chakra-ui/react";
import { DashboardShell } from "@/components/dashboard-shell";
import { SectionCard } from "@/components/dashboard-page-parts";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function CreateGoalPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("weight_loss");
  const [targetValue, setTargetValue] = useState(0);
  const [unit, setUnit] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [loading, setLoading] = useState(false);
  const toast = ();
  const router = useRouter();

  const goalTypes = [
    { value: "weight_loss", label: "Weight Loss", unit: "kg" },
    { value: "weight_gain", label: "Weight Gain", unit: "kg" },
    { value: "muscle_gain", label: "Muscle Gain", unit: "kg" },
    { value: "endurance", label: "Endurance", unit: "minutes" },
    { value: "strength", label: "Strength", unit: "kg" },
    { value: "flexibility", label: "Flexibility", unit: "score" },
    { value: "custom", label: "Custom Goal", unit: "" },
  ];

  const selectedGoalType = goalTypes.find(gt => gt.value === type);

  const handleSubmit = async () => {
    if (!title.trim()) {
      toast({ title: "Error", description: "Goal title is required", status: "error" });
      return;
    }

    if (targetValue <= 0) {
      toast({ title: "Error", description: "Target value must be greater than 0", status: "error" });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/goals", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          description,
          type,
          targetValue,
          unit: unit || selectedGoalType?.unit || "",
          targetDate: targetDate ? new Date(targetDate).toISOString() : undefined,
        }),
      });

      if (!response.ok) throw new Error("Failed to create goal");

      toast({ title: "Success", description: "Goal created successfully", status: "success" });
      router.push("/dashboard/goals");
    } catch (error) {
      toast({ title: "Error", description: "Failed to create goal", status: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardShell active="goals">
      <Grid templateColumns={{ base: "1fr", xl: "1fr 1fr 0.9fr" }} gap="16px">
        <SectionCard>
          <Text color="#111827" fontSize="14px" fontWeight="700" mb="2">Create Fitness Goal</Text>
          <Text color="#9ca3af" fontSize="11px" mb="5">Set achievable fitness goals to track your progress</Text>

          <Stack gap="4">
            <Box>
              <Text color="#111827" fontSize="12px" fontWeight="700" mb="2">Goal Title</Text>
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Lose 5kg in 3 months"
                bg="#f8fafc"
                borderColor="#e5e7eb"
              />
            </Box>

            <Box>
              <Text color="#111827" fontSize="12px" fontWeight="700" mb="2">Goal Type</Text>
              <Select value={type} onChange={(e) => setType(e.target.value)} bg="#f8fafc" borderColor="#e5e7eb">
                {goalTypes.map((gt) => (
                  <option key={gt.value} value={gt.value}>
                    {gt.label}
                  </option>
                ))}
              </Select>
            </Box>

            <Box>
              <Text color="#111827" fontSize="12px" fontWeight="700" mb="2">
                Target Value {selectedGoalType?.unit && `(${selectedGoalType.unit})`}
              </Text>
              <NumberInput value={targetValue} onChange={(_, value) => setTargetValue(value)} min={0}>
                <NumberInput.Field bg="#f8fafc" borderColor="#e5e7eb" />
              </NumberInput>
            </Box>

            {type === "custom" && (
              <Box>
                <Text color="#111827" fontSize="12px" fontWeight="700" mb="2">Custom Unit</Text>
                <Input
                  value={unit}
                  onChange={(e) => setUnit(e.target.value)}
                  placeholder="e.g., km, hours, points"
                  bg="#f8fafc"
                  borderColor="#e5e7eb"
                />
              </Box>
            )}

            <Box>
              <Text color="#111827" fontSize="12px" fontWeight="700" mb="2">Target Date (Optional)</Text>
              <Input
                type="date"
                value={targetDate}
                onChange={(e) => setTargetDate(e.target.value)}
                bg="#f8fafc"
                borderColor="#e5e7eb"
              />
            </Box>

            <Box>
              <Text color="#111827" fontSize="12px" fontWeight="700" mb="2">Description</Text>
              <Textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your goal and how you plan to achieve it"
                bg="#f8fafc"
                borderColor="#e5e7eb"
                rows={3}
              />
            </Box>
          </Stack>
        </SectionCard>

        <SectionCard>
          <Text color="#111827" fontSize="14px" fontWeight="700" mb="4">Goal Preview</Text>

          <Stack gap="4">
            <Box rounded="12px" bg="#f8fafc" p="16px">
              <Text color="#111827" fontSize="16px" fontWeight="700" mb="2">{title || "Your Goal Title"}</Text>
              <Text color="#9ca3af" fontSize="12px" mb="3">{description || "Goal description will appear here"}</Text>

              <Flex justify="space-between" align="center">
                <Box>
                  <Text color="#111827" fontSize="14px" fontWeight="600">
                    Target: {targetValue} {unit || selectedGoalType?.unit || ""}
                  </Text>
                  <Text color="#9ca3af" fontSize="11px">
                    Current: 0 {unit || selectedGoalType?.unit || ""}
                  </Text>
                </Box>
                <Box textAlign="right">
                  <Text color="#111827" fontSize="12px" fontWeight="600">0%</Text>
                  <Text color="#9ca3af" fontSize="10px">Complete</Text>
                </Box>
              </Flex>

              {targetDate && (
                <Text color="#9ca3af" fontSize="11px" mt="2">
                  Target Date: {new Date(targetDate).toLocaleDateString()}
                </Text>
              )}
            </Box>

            <Box rounded="12px" bg="#f8fafc" p="12px" textAlign="center">
              <Text color="#111827" fontWeight="700" fontSize="13px">Goal Type</Text>
              <Text color="#9ca3af" fontSize="11px">{selectedGoalType?.label}</Text>
            </Box>
          </Stack>
        </SectionCard>

        <SectionCard>
          <Text color="#111827" fontSize="14px" fontWeight="700" mb="4">Goal Tips</Text>

          <Stack gap="4">
            <Box rounded="12px" bg="#f8fafc" p="12px">
              <Text color="#111827" fontSize="12px" fontWeight="700" mb="2">🎯 Make it Specific</Text>
              <Text color="#9ca3af" fontSize="10px">Set clear, measurable goals that you can track</Text>
            </Box>

            <Box rounded="12px" bg="#f8fafc" p="12px">
              <Text color="#111827" fontSize="12px" fontWeight="700" mb="2">⏰ Set Realistic Timelines</Text>
              <Text color="#9ca3af" fontSize="10px">Choose achievable timeframes for your goals</Text>
            </Box>

            <Box rounded="12px" bg="#f8fafc" p="12px">
              <Text color="#111827" fontSize="12px" fontWeight="700" mb="2">📊 Track Progress</Text>
              <Text color="#9ca3af" fontSize="10px">Regularly update your progress to stay motivated</Text>
            </Box>

            <Box rounded="12px" bg="#f8fafc" p="12px">
              <Text color="#111827" fontSize="12px" fontWeight="700" mb="2">🏆 Celebrate Milestones</Text>
              <Text color="#9ca3af" fontSize="10px">Reward yourself when you reach mini-goals</Text>
            </Box>
          </Stack>

          <Button
            mt="6"
            colorScheme="red"
            w="full"
            onClick={handleSubmit}
            isLoading={loading}
            loadingText="Creating..."
          >
            Create Goal
          </Button>
        </SectionCard>
      </Grid>
    </DashboardShell>
  );
}