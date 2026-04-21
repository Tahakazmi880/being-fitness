import { Box, Flex, Grid, HStack, Stack, Text } from "@chakra-ui/react";
import { DashboardShell } from "@/components/dashboard-shell";
import { SectionCard } from "@/components/dashboard-page-parts";

export default function ProgressPage() {
  return (
    <DashboardShell active="progress">
      <Grid templateColumns={{ base: "1fr", xl: "0.95fr 1.1fr 1fr" }} gap="16px">
        <Stack gap="16px">
          <SectionCard bg="#ffedd5">
            <Text color="#111827" fontSize="14px" fontWeight="700" mb="2">Health Score</Text>
            <Text color="#111827" fontSize="32px" fontWeight="800">82%</Text>
            <Box mt="3" px="8px" py="4px" rounded="8px" bg="white" w="fit-content" fontSize="10px" color="#ef4444" fontWeight="700">Very Healthy</Box>
            <Text color="#9a6a63" fontSize="11px" mt="3">Keep up your good work, Victoria!</Text>
          </SectionCard>

          <SectionCard bg="#fce7f3">
            <Text color="#111827" fontSize="14px" fontWeight="700" mb="2">Heart Best</Text>
            <Text color="#111827" fontSize="28px" fontWeight="800">110 bpm</Text>
            <Box mt="2" px="8px" py="4px" rounded="8px" bg="white" w="fit-content" fontSize="10px" color="#ec4899" fontWeight="700">Normal</Box>
            <Text color="#9a6a63" fontSize="11px" mt="3">You can swim and ready for exercises!</Text>
          </SectionCard>

          <SectionCard>
            <Text color="#111827" fontSize="14px" fontWeight="700" mb="4">Weight Data</Text>
            <Stack gap="3" mb="4">
              {["Current Weight 72 kg", "Weight Goal 65 kg", "Progress 18 %"].map((item) => (
                <Flex key={item} justify="space-between">
                  <Text color="#6b7280" fontSize="11px">{item.split(" ").slice(0, -2).join(" ")}</Text>
                  <Text color="#111827" fontSize="11px" fontWeight="700">{item.split(" ").slice(-2).join(" ")}</Text>
                </Flex>
              ))}
            </Stack>
            <HStack align="end" gap="8px" h="120px">
              {[80, 56, 56, 34, 48, 24].map((h) => (
                <Box key={h} flex="1" h={`${h}px`} bg="#fdba74" roundedTop="8px" />
              ))}
            </HStack>
          </SectionCard>
        </Stack>

        <Stack gap="16px">
          <SectionCard bg="#dbeafe">
            <Flex justify="center" mb="4">
              <Box position="relative" w="150px" h="150px">
                <Box position="absolute" inset="0" rounded="full" bg="conic-gradient(#38bdf8 0 270deg, #bfdbfe 270deg 360deg)" />
                <Flex position="absolute" inset="18px" rounded="full" bg="#dbeafe" align="center" justify="center" direction="column">
                  <Text color="#111827" fontSize="30px" fontWeight="800">75%</Text>
                  <Text color="#6b7280" fontSize="10px">1420 Completed</Text>
                </Flex>
              </Box>
            </Flex>
            <Text color="#6b7280" fontSize="11px" textAlign="center">Almost there! Keep pushing to reach your goal</Text>
          </SectionCard>

          <SectionCard>
            <Text color="#111827" fontSize="14px" fontWeight="700" mb="4">Goals List</Text>
            <Stack gap="14px">
              {[
                ["Complete 5K Runs", "25 km (5 runs of 5 km each)", 60],
                ["Weekly Yoga Practice", "Yoga 3 sessions per week", 75],
                ["Daily Step Count", "Walking 10,000 steps/day", 85],
              ].map(([title, sub, pct]) => (
                <Box key={String(title)}>
                  <Text color="#111827" fontSize="12px" fontWeight="700">{title}</Text>
                  <Text color="#9ca3af" fontSize="10px" mb="2">{sub}</Text>
                  <Flex justify="space-between" mb="1">
                    <Text color="#ef4444" fontSize="10px" fontWeight="700">{pct}%</Text>
                    <Text color="#9ca3af" fontSize="10px">15/25 km</Text>
                  </Flex>
                  <Box rounded="full" h="6px" bg="#eef2f7">
                    <Box rounded="full" h="6px" bg="#ef4444" w={`${pct}%`} />
                  </Box>
                </Box>
              ))}
            </Stack>
          </SectionCard>
        </Stack>

        <Stack gap="16px">
          <SectionCard>
            <Text color="#111827" fontSize="14px" fontWeight="700" mb="4">Workout Activity</Text>
            <HStack align="end" gap="10px" h="110px">
              {[26, 58, 42, 76, 98, 58, 34].map((height, index) => (
                <Stack key={height} flex="1" align="center" justify="end" gap="8px">
                  <Box w="full" roundedTop="8px" bg={index === 4 ? "#fb923c" : "#fdba74"} h={`${height}px`} />
                  <Text fontSize="10px" color="#9ca3af">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index]}</Text>
                </Stack>
              ))}
            </HStack>
          </SectionCard>

          <SectionCard>
            <Text color="#111827" fontSize="14px" fontWeight="700" mb="4">Calories Statistic</Text>
            <HStack align="end" gap="10px" h="110px">
              {[94, 56, 88, 76, 72, 70, 58].map((height, index) => (
                <Stack key={height} flex="1" align="center" justify="end" gap="8px">
                  <Box w="full" roundedTop="8px" bg={index % 2 ? "#fca5a5" : "#ef4444"} h={`${height}px`} />
                  <Text fontSize="10px" color="#9ca3af">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][index]}</Text>
                </Stack>
              ))}
            </HStack>
          </SectionCard>

          <Grid templateColumns="1fr 1fr" gap="12px">
            {[
              ["Calories", "1,570 / 2,500 cal", "#ccfbf1"],
              ["Protein", "25 / 32 gr", "#fee2e2"],
              ["Carbs", "67 / 120 gr", "#d1fae5"],
              ["Fats", "42 / 68 gr", "#dbeafe"],
            ].map(([title, value, bg]) => (
              <SectionCard key={String(title)} bg={String(bg)} p="14px">
                <Text color="#111827" fontSize="12px" fontWeight="700">{title}</Text>
                <Text color="#6b7280" fontSize="10px" mt="2">{value}</Text>
              </SectionCard>
            ))}
          </Grid>
        </Stack>
      </Grid>
    </DashboardShell>
  );
}
