"use client";

import { Flex, HStack, Input, Box, Text, Grid, Image, Stack } from "@chakra-ui/react";
import { DashboardShell } from "@/components/dashboard-shell";
import { SectionCard, TinyStatBadge } from "@/components/dashboard-page-parts";
import { useState, useEffect } from "react";

interface Workout {
  _id: string;
  name: string;
  description: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  duration: number;
  category: string;
  exercises: string[];
  createdAt: string;
}

export default function WorkoutFilterPage() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [filteredWorkouts, setFilteredWorkouts] = useState<Workout[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string | null>(null);
  const [selectedDuration, setSelectedDuration] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadWorkouts();
  }, []);

  useEffect(() => {
    filterWorkouts();
  }, [workouts, searchTerm, selectedDifficulty, selectedDuration]);

  const loadWorkouts = async () => {
    try {
      const response = await fetch("/api/workouts");
      if (response.ok) {
        const data = await response.json();
        setWorkouts(data.workouts);
      }
    } catch (error) {
      console.error("Failed to load workouts");
      setError("Failed to load workouts");
    } finally {
      setLoading(false);
    }
  };

  const filterWorkouts = () => {
    let filtered = workouts;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(workout =>
        workout.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        workout.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        workout.category.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Difficulty filter
    if (selectedDifficulty && selectedDifficulty !== "Clear All") {
      filtered = filtered.filter(workout => workout.difficulty === selectedDifficulty.toLowerCase());
    }

    // Duration filter
    if (selectedDuration) {
      const [min, max] = selectedDuration.split("-").map(d => parseInt(d.replace(" min", "")));
      filtered = filtered.filter(workout => workout.duration >= min && workout.duration <= max);
    }

    setFilteredWorkouts(filtered);
  };

  const handleDifficultyFilter = (difficulty: string) => {
    if (difficulty === "Clear All") {
      setSelectedDifficulty(null);
    } else {
      setSelectedDifficulty(difficulty);
    }
  };

  const handleDurationFilter = (duration: string) => {
    setSelectedDuration(duration);
  };

  const clearAllFilters = () => {
    setSearchTerm("");
    setSelectedDifficulty(null);
    setSelectedDuration(null);
  };

  if (loading) {
    return (
      <DashboardShell active="workout-filter">
        <SectionCard>
          <Text>Loading workouts...</Text>
        </SectionCard>
      </DashboardShell>
    );
  }

  return (
    <DashboardShell active="workout-filter">
      <SectionCard>
        {error && (
          <Box mb="16px" p="12px" bg="#fee2e2" rounded="8px" color="#b91c1c" fontSize="12px">
            {error}
          </Box>
        )}
        <Flex justify="space-between" wrap="wrap" gap="10px" mb="16px">
          <Input
            placeholder="Search for workout"
            h="38px"
            maxW={{ base: "100%", md: "260px" }}
            bg="#f8fafc"
            borderColor="#e5e7eb"
            fontSize="12px"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <HStack gap="8px" wrap="wrap">
            <TinyStatBadge
              label="Clear All"
              active={selectedDifficulty === null && selectedDuration === null && !searchTerm}
              onClick={clearAllFilters}
            />
            <TinyStatBadge
              label="Beginner"
              active={selectedDifficulty === "Beginner"}
              onClick={() => handleDifficultyFilter("Beginner")}
            />
            <TinyStatBadge
              label="Intermediate"
              active={selectedDifficulty === "Intermediate"}
              onClick={() => handleDifficultyFilter("Intermediate")}
            />
            <TinyStatBadge
              label="Advanced"
              active={selectedDifficulty === "Advanced"}
              onClick={() => handleDifficultyFilter("Advanced")}
            />
            <TinyStatBadge
              label="10-20 min"
              active={selectedDuration === "10-20 min"}
              onClick={() => handleDurationFilter("10-20 min")}
            />
            <TinyStatBadge
              label="20-40 min"
              active={selectedDuration === "20-40 min"}
              onClick={() => handleDurationFilter("20-40 min")}
            />
            <TinyStatBadge
              label="40+ min"
              active={selectedDuration === "40+ min"}
              onClick={() => handleDurationFilter("40+ min")}
            />
          </HStack>
        </Flex>

        {filteredWorkouts.length === 0 ? (
          <Box textAlign="center" py="8">
            <Text color="#9ca3af">No workouts found matching your criteria</Text>
          </Box>
        ) : (
          <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", xl: "repeat(3, 1fr)" }} gap="16px">
            {filteredWorkouts.map((workout) => (
              <Box key={workout._id} cursor="pointer" _hover={{ transform: "translateY(-2px)" }} transition="all 0.2s">
                <Box rounded="16px" overflow="hidden" bg="#eef2f7" h="150px" position="relative">
                  <Image src="/hero-athlete.png" alt={workout.name} fill style={{ objectFit: "cover" }} />
                </Box>
                <Text mt="3" color="#111827" fontSize="12px" fontWeight="700">{workout.name}</Text>
                <Stack direction="row" spacing="2" mt="1">
                  <Text color="#9ca3af" fontSize="10px" textTransform="capitalize">{workout.difficulty}</Text>
                  <Text color="#9ca3af" fontSize="10px">•</Text>
                  <Text color="#9ca3af" fontSize="10px">{workout.duration} min</Text>
                </Stack>
                <Text color="#9ca3af" fontSize="10px" mt="1">{workout.category}</Text>
              </Box>
            ))}
          </Grid>
        )}
      </SectionCard>
    </DashboardShell>
  );
}
