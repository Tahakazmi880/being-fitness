import { Box, Flex, Grid, HStack, Stack, Text } from "@chakra-ui/react";
import { DashboardShell } from "@/components/dashboard-shell";
import { SectionCard } from "@/components/dashboard-page-parts";

export default function WorkoutSummaryPage() {
  return (
    <DashboardShell active="workout-summary">
      <Grid templateColumns={{ base: "1fr", xl: "1fr 1.1fr 0.9fr" }} gap="16px">
        <Stack gap="16px">
          <SectionCard>
            <Text color="#111827" fontSize="14px" fontWeight="700" mb="4">Workout Filter</Text>
            <Text color="#9ca3af" fontSize="11px" mb="5">Workout Top Filter</Text>
            <Grid templateColumns="repeat(2, 1fr)" gap="12px">
              {["00:58:56 Total time", "164 bpm Avg Heart Rate", "617 Kcal Active Calories", "640 Kcal Total Calories"].map((item) => (
                <Box key={item} rounded="12px" bg="#f8fafc" p="12px">
                  <Text color="#111827" fontWeight="800" fontSize="20px">{item.split(" ")[0]}</Text>
                  <Text color="#9ca3af" fontSize="10px">{item.substring(item.indexOf(" ") + 1)}</Text>
                </Box>
              ))}
            </Grid>
          </SectionCard>

          <SectionCard>
            <Flex justify="space-between" mb="5">
              <Text color="#111827" fontSize="14px" fontWeight="700">Heart Rate</Text>
              <Text color="#6b7280" fontSize="11px">178 max</Text>
            </Flex>
            <HStack align="end" h="120px" gap="10px">
              {[42, 88, 58, 80, 94, 72].map((value) => (
                <Box key={value} flex="1" h={`${value}px`} bg="#fdba74" roundedTop="8px" />
              ))}
            </HStack>
          </SectionCard>
        </Stack>

        <SectionCard>
          <Text color="#111827" fontSize="14px" fontWeight="700" mb="4">Heart Rate Zone</Text>
          <Stack gap="14px">
            {[
              ["Anaerobic", "26:01:00", "#3b82f6", 90],
              ["Aerobic", "05:49:00", "#fb923c", 66],
              ["Intensive", "10:06:00", "#f59e0b", 48],
              ["Light", "00:00:00", "#ef4444", 32],
              ["Relaxed", "57% 02:00", "#f472b6", 20],
            ].map(([name, time, color, value]) => (
              <Box key={String(name)}>
                <Flex justify="space-between" mb="2">
                  <Text color="#111827" fontSize="12px" fontWeight="700">{name}</Text>
                  <Text color="#9ca3af" fontSize="10px">{time}</Text>
                </Flex>
                <Box rounded="full" h="6px" bg="#eef2f7">
                  <Box rounded="full" h="6px" bg={String(color)} w={`${value}%`} />
                </Box>
              </Box>
            ))}
          </Stack>
        </SectionCard>

        <Stack gap="16px">
          <SectionCard>
            <Text color="#111827" fontSize="14px" fontWeight="700" mb="4">Training Effect</Text>
            <Text color="#9ca3af" fontSize="11px" mb="5">Recovery: 2.1</Text>
            <HStack gap="0" rounded="full" overflow="hidden" h="8px" mb="4">
              {["#ef4444", "#f59e0b", "#22c55e", "#fb7185"].map((color) => (
                <Box key={color} flex="1" bg={color} />
              ))}
            </HStack>
            <Grid templateColumns="repeat(2, 1fr)" gap="10px">
              {["Minor", "Recovery", "Maintaining", "Improving"].map((item) => (
                <Box key={item} rounded="12px" bg="#f8fafc" p="10px">
                  <Text color="#6b7280" fontSize="10px">{item}</Text>
                </Box>
              ))}
            </Grid>
          </SectionCard>

          <SectionCard>
            <Flex justify="space-between" mb="4">
              <Text color="#111827" fontSize="14px" fontWeight="700">Warm-up</Text>
              <Text color="#9ca3af" fontSize="11px">3 Exercises 2 Minutes</Text>
            </Flex>
            <Stack gap="10px">
              {["Cobra Stretch", "Plank Ups", "Rest"].map((item, index) => (
                <HStack key={item} rounded="12px" border="1px solid #e5e7eb" p="10px" justify="space-between">
                  <HStack>
                    <Box w="34px" h="34px" rounded="10px" bg={index === 2 ? "#3b82f6" : "#eef2f7"} />
                    <Stack gap="1">
                      <Text color="#111827" fontSize="12px" fontWeight="700">{item}</Text>
                      <Text color="#9ca3af" fontSize="10px">0:30</Text>
                    </Stack>
                  </HStack>
                </HStack>
              ))}
            </Stack>
          </SectionCard>
        </Stack>
      </Grid>
    </DashboardShell>
  );
}
