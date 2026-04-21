"use client";

import { Box, Button, Flex, Grid, HStack, Stack, Text, Input, NumberInput, Select, Textarea } from "@chakra-ui/react";
import { DashboardShell } from "@/components/dashboard-shell";
import { SectionCard } from "@/components/dashboard-page-parts";
import { useState } from "react";
import { useRouter } from "next/navigation";

interface Exercise {
  name: string;
  sets: number;
  reps: number;
  weight: number;
  notes: string;
}

export default function CreateWorkoutPage() {
  const [workoutName, setWorkoutName] = useState("");
  const [category, setCategory] = useState("strength");
  const [exercises, setExercises] = useState<Exercise[]>([{ name: "", sets: 1, reps: 1, weight: 0, notes: "" }]);
  const [duration, setDuration] = useState(0);
  const [calories, setCalories] = useState(0);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const toast = ();
  const router = useRouter();

  const addExercise = () => {
    setExercises([...exercises, { name: "", sets: 1, reps: 1, weight: 0, notes: "" }]);
  };

  const updateExercise = (index: number, field: keyof Exercise, value: string | number) => {
    const updated = [...exercises];
    updated[index] = { ...updated[index], [field]: value };
    setExercises(updated);
  };

  const removeExercise = (index: number) => {
    setExercises(exercises.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (!workoutName.trim()) {
      toast({ title: "Error", description: "Workout name is required", status: "error" });
      return;
    }

    if (exercises.some(e => !e.name.trim())) {
      toast({ title: "Error", description: "All exercises must have names", status: "error" });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/workouts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: workoutName,
          category,
          exercises,
          duration,
          calories,
          notes,
        }),
      });

      if (!response.ok) throw new Error("Failed to create workout");

      toast({ title: "Success", description: "Workout created successfully", status: "success" });
      router.push("/dashboard/workout");
    } catch (error) {
      toast({ title: "Error", description: "Failed to create workout", status: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardShell active="create-workout">
      <Grid templateColumns={{ base: "1fr", xl: "1fr 1fr 0.9fr" }} gap="16px">
        <SectionCard>
          <Text color="#111827" fontSize="14px" fontWeight="700" mb="2">Create Custom Workout</Text>
          <Text color="#9ca3af" fontSize="11px" mb="5">Log each workout you complete to help track your fitness program</Text>

          <Stack gap="4">
            <Box>
              <Text color="#111827" fontSize="12px" fontWeight="700" mb="2">Workout Name</Text>
              <Input
                value={workoutName}
                onChange={(e) => setWorkoutName(e.target.value)}
                placeholder="Enter workout name"
                bg="#f8fafc"
                borderColor="#e5e7eb"
              />
            </Box>

            <Box>
              <Text color="#111827" fontSize="12px" fontWeight="700" mb="2">Category</Text>
              <Select value={category} onChange={(e) => setCategory(e.target.value)} bg="#f8fafc" borderColor="#e5e7eb">
                <option value="strength">Strength</option>
                <option value="cardio">Cardio</option>
                <option value="flexibility">Flexibility</option>
                <option value="sports">Sports</option>
                <option value="other">Other</option>
              </Select>
            </Box>

            <Box>
              <Text color="#111827" fontSize="12px" fontWeight="700" mb="2">Duration (minutes)</Text>
              <NumberInput value={duration} onChange={(_, value) => setDuration(value)} min={0}>
                <NumberInput.Field bg="#f8fafc" borderColor="#e5e7eb" />
              </NumberInput>
            </Box>

            <Box>
              <Text color="#111827" fontSize="12px" fontWeight="700" mb="2">Calories Burned</Text>
              <NumberInput value={calories} onChange={(_, value) => setCalories(value)} min={0}>
                <NumberInput.Field bg="#f8fafc" borderColor="#e5e7eb" />
              </NumberInput>
            </Box>

            <Box>
              <Text color="#111827" fontSize="12px" fontWeight="700" mb="2">Notes</Text>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Additional notes"
                bg="#f8fafc"
                borderColor="#e5e7eb"
                rows={3}
              />
            </Box>
          </Stack>
        </SectionCard>

        <SectionCard>
          <Text color="#111827" fontSize="14px" fontWeight="700" mb="4">Exercises</Text>

          <Stack gap="4">
            {exercises.map((exercise, index) => (
              <Box key={index} rounded="12px" border="1px solid #e5e7eb" p="12px">
                <Flex justify="space-between" mb="3">
                  <Text color="#111827" fontSize="12px" fontWeight="700">Exercise {index + 1}</Text>
                  {exercises.length > 1 && (
                    <Button size="xs" colorScheme="red" variant="outline" onClick={() => removeExercise(index)}>
                      Remove
                    </Button>
                  )}
                </Flex>

                <Stack gap="3">
                  <Input
                    placeholder="Exercise name"
                    value={exercise.name}
                    onChange={(e) => updateExercise(index, "name", e.target.value)}
                    bg="#f8fafc"
                    borderColor="#e5e7eb"
                    size="sm"
                  />

                  <Grid templateColumns="repeat(3, 1fr)" gap="2">
                    <Box>
                      <Text fontSize="10px" color="#6b7280" mb="1">Sets</Text>
                      <NumberInput value={exercise.sets} onChange={(_, value) => updateExercise(index, "sets", value)} min={1}>
                        <NumberInput.Field bg="#f8fafc" borderColor="#e5e7eb" size="sm" />
                      </NumberInput>
                    </Box>
                    <Box>
                      <Text fontSize="10px" color="#6b7280" mb="1">Reps</Text>
                      <NumberInput value={exercise.reps} onChange={(_, value) => updateExercise(index, "reps", value)} min={1}>
                        <NumberInput.Field bg="#f8fafc" borderColor="#e5e7eb" size="sm" />
                      </NumberInput>
                    </Box>
                    <Box>
                      <Text fontSize="10px" color="#6b7280" mb="1">Weight (kg)</Text>
                      <NumberInput value={exercise.weight} onChange={(_, value) => updateExercise(index, "weight", value)} min={0}>
                        <NumberInput.Field bg="#f8fafc" borderColor="#e5e7eb" size="sm" />
                      </NumberInput>
                    </Box>
                  </Grid>

                  <Textarea
                    placeholder="Notes"
                    value={exercise.notes}
                    onChange={(e) => updateExercise(index, "notes", e.target.value)}
                    bg="#f8fafc"
                    borderColor="#e5e7eb"
                    size="sm"
                    rows={2}
                  />
                </Stack>
              </Box>
            ))}

            <Button onClick={addExercise} colorScheme="blue" variant="outline" w="full">
              Add Exercise
            </Button>
          </Stack>
        </SectionCard>

        <SectionCard>
          <Text color="#111827" fontSize="14px" fontWeight="700" mb="4">Summary</Text>

          <Stack gap="4">
            <Box rounded="12px" bg="#f8fafc" p="12px" textAlign="center">
              <Text color="#111827" fontWeight="700" fontSize="13px">{exercises.length}</Text>
              <Text color="#9ca3af" fontSize="10px">Exercises</Text>
            </Box>

            <Box rounded="12px" bg="#f8fafc" p="12px" textAlign="center">
              <Text color="#111827" fontWeight="700" fontSize="13px">{exercises.reduce((sum, e) => sum + e.sets, 0)}</Text>
              <Text color="#9ca3af" fontSize="10px">Total Sets</Text>
            </Box>

            <Box rounded="12px" bg="#f8fafc" p="12px" textAlign="center">
              <Text color="#111827" fontWeight="700" fontSize="13px">{duration || 0}</Text>
              <Text color="#9ca3af" fontSize="10px">Duration (min)</Text>
            </Box>

            <Box rounded="12px" bg="#f8fafc" p="12px" textAlign="center">
              <Text color="#111827" fontWeight="700" fontSize="13px">{calories || 0}</Text>
              <Text color="#9ca3af" fontSize="10px">Calories</Text>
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
            Create Workout
          </Button>
        </SectionCard>
      </Grid>
    </DashboardShell>
  );
}
