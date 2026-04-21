import { Box, Button, Flex, Grid, HStack, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import { DashboardShell } from "@/components/dashboard-shell";
import { SectionCard } from "@/components/dashboard-page-parts";

const exerciseBlocks = [
  { title: "Cobra Stretch", sets: "x14" },
  { title: "Plank Ups", sets: "x10" },
  { title: "Rest", sets: "0:30" },
  { title: "Double Heel", sets: "x20" },
  { title: "Lung Jumps", sets: "x20" },
  { title: "Squat Jump", sets: "x20" },
  { title: "Rest", sets: "0:30" },
];

export default function BodyWorkoutPage() {
  return (
    <DashboardShell active="body-workout">
      <Grid templateColumns={{ base: "1fr", xl: "1.05fr 0.95fr 0.9fr" }} gap="16px">
        <SectionCard>
          <Box rounded="18px" overflow="hidden" bg="#eef2f7" h="220px" position="relative" mb="4">
            <Image src="/hero-athlete.png" alt="Workout model" fill style={{ objectFit: "cover" }} />
          </Box>
          <Text color="#9ca3af" fontSize="11px" mb="4">Resistance training is an essential component of any fitness routine.</Text>
          <HStack gap="8px" wrap="wrap" mb="5">
            {["30 min", "340 kcal", "Beginner"].map((item) => (
              <Box key={item} px="12px" py="8px" rounded="10px" bg="#f8fafc" fontSize="11px" color="#6b7280" fontWeight="600">{item}</Box>
            ))}
          </HStack>
          <Text color="#111827" fontSize="14px" fontWeight="700" mb="3">Equipment</Text>
          <Grid templateColumns="repeat(2, 1fr)" gap="10px" mb="4">
            {["2 Dumbbells", "Mat"].map((item) => (
              <Box key={item} rounded="12px" border="1px solid #e5e7eb" p="12px">
                <Text color="#111827" fontSize="12px" fontWeight="700">{item}</Text>
              </Box>
            ))}
          </Grid>
          <Stack gap="10px">
            {["Schedule workout", "Pick a playlist"].map((item) => (
              <Flex key={item} justify="space-between" rounded="12px" border="1px solid #e5e7eb" p="12px">
                <Text color="#6b7280" fontSize="12px">{item}</Text>
                <Text color="#9ca3af">⌄</Text>
              </Flex>
            ))}
          </Stack>
        </SectionCard>

        <SectionCard>
          <Flex justify="space-between" mb="4">
            <Text color="#111827" fontSize="14px" fontWeight="700">Exercises</Text>
            <Text color="#9ca3af" fontSize="11px">3 Exercises 2 Minutes</Text>
          </Flex>
          <Stack gap="10px">
            {exerciseBlocks.map((exercise) => (
              <HStack key={`${exercise.title}-${exercise.sets}`} rounded="12px" border="1px solid #e5e7eb" p="10px" justify="space-between">
                <HStack>
                  <Box rounded="10px" w="38px" h="38px" bg={exercise.title === "Rest" ? "#ef4444" : "#eef2f7"} />
                  <Stack gap="1">
                    <Text color="#111827" fontSize="12px" fontWeight="700">{exercise.title}</Text>
                    <Text color="#9ca3af" fontSize="10px">{exercise.sets}</Text>
                  </Stack>
                </HStack>
              </HStack>
            ))}
          </Stack>
        </SectionCard>

        <SectionCard>
          <Flex justify="space-between" mb="4">
            <Stack gap="1">
              <Text color="#111827" fontSize="14px" fontWeight="700">Training</Text>
              <Text color="#9ca3af" fontSize="11px">Exercise 5/12</Text>
            </Stack>
            <Text color="#111827" fontSize="20px" fontWeight="800">06:39</Text>
          </Flex>
          <Box rounded="18px" overflow="hidden" bg="#eef2f7" h="280px" position="relative" mb="4">
            <Image src="/hero-athlete.png" alt="Current exercise" fill style={{ objectFit: "cover" }} />
          </Box>
          <Text textAlign="center" color="#111827" fontSize="30px" fontWeight="800">00:22</Text>
          <Text textAlign="center" color="#111827" fontSize="18px" fontWeight="700" mb="4">Lung Jumps Alternated</Text>
          <Box rounded="12px" border="1px solid #e5e7eb" p="12px" mb="4">
            <Text color="#9ca3af" fontSize="11px">Next exercise</Text>
            <Text color="#111827" fontSize="12px" fontWeight="700">Cobra Stretch</Text>
          </Box>
          <Grid templateColumns="1fr 1fr" gap="10px">
            <Button variant="outline" borderColor="#fecaca" color="#ef4444">Pause</Button>
            <Button bg="#ef4444" color="white">Finish</Button>
          </Grid>
        </SectionCard>
      </Grid>
    </DashboardShell>
  );
}
