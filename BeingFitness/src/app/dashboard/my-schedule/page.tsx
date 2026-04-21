import { Box, Flex, Grid, HStack, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import { DashboardShell } from "@/components/dashboard-shell";
import { SectionCard } from "@/components/dashboard-page-parts";

const labels = ["Cardio Workout", "Strength Training", "Flexibility & Mobility", "Core Training", "Mind & Body", "Recovery & Relaxation"];
const trainerCards = ["Cameron Williamson", "Cameron Williamson"];

export default function MySchedulePage() {
  return (
    <DashboardShell active="schedule">
      <Grid templateColumns={{ base: "1fr", xl: "1.25fr 0.85fr" }} gap="16px">
        <SectionCard>
          <Flex justify="space-between" align={{ base: "start", md: "center" }} wrap="wrap" gap="10px" mb="16px">
            <HStack gap="8px">
              <Box px="10px" py="6px" rounded="8px" bg="#f8fafc" fontSize="10px" color="#6b7280">today</Box>
            </HStack>
            <Text color="#111827" fontWeight="800" fontSize="20px">Jun 8 - 14, 2025</Text>
            <HStack gap="8px">
              {["month", "week", "list"].map((item, index) => (
                <Box key={item} px="10px" py="6px" rounded="8px" bg={index === 1 ? "#ef4444" : "#f8fafc"} color={index === 1 ? "white" : "#6b7280"} fontSize="10px" fontWeight="700">
                  {item}
                </Box>
              ))}
            </HStack>
          </Flex>

          <HStack gap="8px" wrap="wrap" mb="16px">
            {labels.map((label, index) => (
              <Box key={label} px="10px" py="6px" rounded="999px" bg={["#d1fae5", "#dbeafe", "#fee2e2", "#fef3c7", "#e0f2fe", "#fce7f3"][index]} color="#374151" fontSize="10px" fontWeight="700">
                {label}
              </Box>
            ))}
          </HStack>

          <Grid templateColumns="80px repeat(7, 1fr)" border="1px solid #eef2f7" rounded="18px" overflow="hidden">
            <Box bg="#f8fafc" p="10px" />
            {["Sun 8/8", "Mon 6/9", "Tue 6/10", "Wed 6/11", "Thu 6/12", "Fri 6/13", "Sat 6/14"].map((day) => (
              <Box key={day} bg="#f8fafc" px="8px" py="10px" borderLeft="1px solid #eef2f7">
                <Text color="#6b7280" fontSize="10px" textAlign="center">{day}</Text>
              </Box>
            ))}

            {["12 am", "1 am", "2 am", "3 am", "4 am", "5 am"].flatMap((time) => [
              <Box key={`${time}-label`} px="10px" py="18px" borderTop="1px solid #eef2f7">
                <Text color="#9ca3af" fontSize="10px">{time}</Text>
              </Box>,
              ...Array.from({ length: 7 }).map((_, i) => (
                <Box key={`${time}-${i}`} minH="58px" borderTop="1px solid #eef2f7" borderLeft="1px solid #eef2f7" />
              )),
            ])}
          </Grid>
        </SectionCard>

        <Stack gap="16px">
          <SectionCard>
            <Stack gap="12px">
              {[
                ["Last Training", "8"],
                ["Total Duration", "7 Hour"],
                ["Total Calories", "5.400 Cal"],
              ].map(([title, value]) => (
                <HStack key={title} rounded="14px" border="1px solid #eef2f7" p="12px" justify="space-between">
                  <Text color="#111827" fontSize="12px" fontWeight="700">{title}</Text>
                  <Text color="#6b7280" fontSize="11px">{value}</Text>
                </HStack>
              ))}
            </Stack>
          </SectionCard>

          <SectionCard>
            <Flex justify="space-between" align="center" mb="4">
              <Box px="10px" py="6px" rounded="8px" bg="#ef4444" color="white" fontSize="10px" fontWeight="700">■</Box>
              <Text color="#111827" fontSize="12px" fontWeight="700">November 2025</Text>
              <Box px="10px" py="6px" rounded="8px" bg="#ef4444" color="white" fontSize="10px" fontWeight="700">›</Box>
            </Flex>
            <Grid templateColumns="repeat(7, 1fr)" gap="6px">
              {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa", "", "2", "3", "4", "5", "6", "7", "8", "9", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "30"].map((day, index) => (
                <Flex key={`${day}-${index}`} h="24px" align="center" justify="center" rounded="6px" bg={day === "9" ? "#ef4444" : "transparent"} color={day === "9" ? "white" : "#6b7280"} fontSize="10px" fontWeight={index < 7 ? "700" : "500"}>
                  {day}
                </Flex>
              ))}
            </Grid>
          </SectionCard>

          <SectionCard>
            <Text color="#111827" fontSize="14px" fontWeight="700" mb="4">Trainer Info</Text>
            <Grid templateColumns="1fr 1fr" gap="12px">
              {trainerCards.map((trainer, index) => (
                <Box key={`${trainer}-${index}`} rounded="14px" border="1px solid #eef2f7" overflow="hidden">
                  <Box h="92px" bg="#eef2f7" position="relative">
                    <Image src="/hero-athlete.png" alt={trainer} fill style={{ objectFit: "cover" }} />
                  </Box>
                  <Box p="10px">
                    <Text color="#111827" fontSize="12px" fontWeight="700">{trainer}</Text>
                    <Text color="#9ca3af" fontSize="10px">Fitness Specialist</Text>
                    <Flex justify="space-between" mt="3">
                      <Text color="#9ca3af" fontSize="10px">2S 10K</Text>
                      <Text color="#ef4444" fontSize="10px" fontWeight="700">View Profile</Text>
                    </Flex>
                  </Box>
                </Box>
              ))}
            </Grid>
          </SectionCard>
        </Stack>
      </Grid>
    </DashboardShell>
  );
}
