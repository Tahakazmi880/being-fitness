import { Badge, Box, Flex, Grid, HStack, Input, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import type { ReactNode } from "react";

export function SectionCard({ children, ...props }: { children: ReactNode } & Record<string, unknown>) {
  return (
    <Box bg="white" rounded="22px" p="18px" boxShadow="0 12px 40px rgba(15, 23, 42, 0.06)" {...props}>
      {children}
    </Box>
  );
}

export function SearchBarRow({ buttonLabel }: { buttonLabel?: string }) {
  return (
    <Flex justify="space-between" gap="10px" wrap="wrap" mb="16px">
      <Input placeholder="Search for menu" h="38px" bg="white" borderColor="#e5e7eb" fontSize="12px" maxW={{ base: "100%", md: "260px" }} />
      {buttonLabel ? (
        <Flex align="center" gap="10px" wrap="wrap">
          <Box px="12px" py="9px" rounded="8px" bg="#f8fafc" color="#6b7280" fontSize="11px">All</Box>
          <Box px="12px" py="9px" rounded="8px" bg="#ef4444" color="white" fontSize="11px" fontWeight="700">{buttonLabel}</Box>
        </Flex>
      ) : null}
    </Flex>
  );
}

export function TinyStatBadge({ label, active = false, onClick }: { label: string; active?: boolean; onClick?: () => void }) {
  return (
    <Box
      px="12px"
      py="8px"
      rounded="8px"
      bg={active ? "#ef4444" : "#f8fafc"}
      color={active ? "white" : "#6b7280"}
      fontSize="11px"
      fontWeight="700"
      cursor={onClick ? "pointer" : "default"}
      onClick={onClick}
      _hover={onClick ? { opacity: 0.8 } : {}}
    >
      {label}
    </Box>
  );
}

export function ExerciseList({ title = "Best Exercises", buttonLabel = "All Exercises" }: { title?: string; buttonLabel?: string }) {
  const exercises = ["Sumo Squat", "Front Lunge", "Leg Abduction", "Arm circles", "Leg Kickbacks", "Sit-ups"];
  return (
    <SectionCard>
      <Flex justify="space-between" mb="4">
        <Text color="#111827" fontSize="14px" fontWeight="700">{title}</Text>
        <Box rounded="8px" bg="#ef4444" color="white" px="10px" py="6px" fontSize="11px" fontWeight="700">
          {buttonLabel}
        </Box>
      </Flex>
      <Stack gap="10px">
        {exercises.map((exercise, index) => (
          <HStack key={exercise} rounded="12px" border="1px solid #e5e7eb" p="10px" justify="space-between">
            <HStack gap="10px">
              <Box rounded="10px" overflow="hidden" w="48px" h="48px" bg="#eef2f7" position="relative">
                <Image src="/hero-athlete.png" alt={exercise} fill style={{ objectFit: "cover" }} />
              </Box>
              <Stack gap="1">
                <Text color="#111827" fontSize="12px" fontWeight="700">{exercise}</Text>
                <Text color="#9ca3af" fontSize="10px">0{index + 4}:00 - 0{index + 5}:15</Text>
              </Stack>
            </HStack>
          </HStack>
        ))}
      </Stack>
    </SectionCard>
  );
}

export function WorkoutTiles() {
  const workouts = [
    "Strength & Conditioning",
    "Power yoga Flow",
    "High-Intensity Interval",
    "Pilates Reformer Class",
    "Functional Core Training",
    "Calisthenics Strength Training",
    "Yoga for Stress Relief",
    "Body Sculpting Circuit",
  ];

  return (
    <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", xl: "repeat(3, 1fr)" }} gap="16px">
      {workouts.map((workout) => (
        <Box key={workout}>
          <Box rounded="16px" overflow="hidden" bg="#eef2f7" h="150px" position="relative">
            <Image src="/hero-athlete.png" alt={workout} fill style={{ objectFit: "cover" }} />
          </Box>
          <Text mt="3" color="#111827" fontSize="12px" fontWeight="700">{workout}</Text>
          <Text color="#9ca3af" fontSize="10px">Beginner   20 sec</Text>
        </Box>
      ))}
    </Grid>
  );
}

export function NutritionBox() {
  const facts = [
    ["Calories", "350"],
    ["Total Carbohydrates", "10 gr"],
    ["Protein", "25 gr"],
    ["Total Fat", "20 gr"],
    ["Cholesterol", "370 mg"],
    ["Sodium", "720 mg"],
    ["Potassium", "500 mg"],
    ["Vitamin A", "120% DV"],
    ["Vitamin C", "20% DV"],
    ["Calcium", "10% DV"],
    ["Iron", "15% DV"],
  ];

  return (
    <SectionCard>
      <Text color="#111827" fontSize="15px" fontWeight="700" mb="4">Nutrition Facts</Text>
      <Stack gap="10px">
        {facts.map(([name, value]) => (
          <Flex key={name} justify="space-between" borderBottom="1px solid #f1f5f9" pb="8px">
            <Text color="#374151" fontSize="12px">{name}</Text>
            <Text color="#111827" fontSize="12px" fontWeight="600">{value}</Text>
          </Flex>
        ))}
      </Stack>
    </SectionCard>
  );
}

export function SectionHeader({ title, badge }: { title: string; badge?: string }) {
  return (
    <Flex justify="space-between" mb="5">
      <Text color="#111827" fontSize="14px" fontWeight="700">{title}</Text>
      {badge ? <Badge rounded="full" bg="#f8fafc" color="#6b7280" px="10px" py="4px">{badge}</Badge> : null}
    </Flex>
  );
}
