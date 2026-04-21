import { Box, Flex, Grid, HStack, Input, Text } from "@chakra-ui/react";
import { DashboardShell } from "@/components/dashboard-shell";
import { SectionCard } from "@/components/dashboard-page-parts";

const goalRows = [
  ["Squats", "4", "12 repetitions", "60 seconds", "60 kg", "180 cal", "Completed", "#22c55e", "#dcfce7"],
  ["Dead-lifts", "3", "10 repetitions", "60 seconds", "50 kg", "180 cal", "Completed", "#22c55e", "#dcfce7"],
  ["Bench Press", "3", "8 repetitions", "60 seconds", "50 kg", "180 cal", "In Progress", "#ec4899", "#fce7f3"],
  ["Pull-Ups", "4", "8 repetitions", "60 seconds", "50 kg", "180 cal", "Skipped", "#f87171", "#fee2e2"],
  ["Plank", "3", "60 repetitions", "60 seconds", "30 kg", "180 cal", "Completed", "#22c55e", "#dcfce7"],
  ["Running", "1", "30 repetitions", "60 seconds", "N/A kg", "190 cal", "Completed", "#22c55e", "#dcfce7"],
  ["Lunges", "3", "15 repetitions", "60 seconds", "60 kg", "180 cal", "Not Started", "#f59e0b", "#fef3c7"],
  ["Shoulder Press", "3", "10 repetitions", "60 seconds", "60 kg", "180 cal", "Not Started", "#f59e0b", "#fef3c7"],
];

export default function GoalsPage() {
  return (
    <DashboardShell active="goals">
      <SectionCard>
        <Flex justify="space-between" gap="10px" wrap="wrap" mb="16px">
          <Input placeholder="Search for menu" h="38px" maxW={{ base: "100%", md: "260px" }} bg="#f8fafc" borderColor="#e5e7eb" fontSize="12px" />
          <HStack gap="10px" wrap="wrap">
            <Box px="12px" py="9px" rounded="8px" bg="#f8fafc" color="#6b7280" fontSize="11px">Status</Box>
            <Box px="12px" py="9px" rounded="8px" bg="#f8fafc" color="#6b7280" fontSize="11px">This Week</Box>
            <Box px="12px" py="9px" rounded="8px" bg="#ef4444" color="white" fontSize="11px" fontWeight="700">Add Exercise</Box>
          </HStack>
        </Flex>

        <Box overflowX="auto">
          <Grid minW="920px" templateColumns="2fr repeat(6, 1fr)" gap="0" border="1px solid #eef2f7" rounded="18px" overflow="hidden">
            {["Exercise Name", "Sets", "Reps", "Rest", "Weight", "Calories", "Status"].map((heading) => (
              <Box key={heading} bg="#f8fafc" px="14px" py="12px" borderBottom="1px solid #eef2f7">
                <Text color="#6b7280" fontSize="11px" fontWeight="700">{heading}</Text>
              </Box>
            ))}

            {goalRows.flatMap((row) =>
              row.map((cell, index) => (
                <Box key={`${row[0]}-${index}`} px="14px" py="14px" borderBottom="1px solid #f1f5f9">
                  {index === 0 ? (
                    <HStack>
                      <Flex w="24px" h="24px" rounded="8px" bg="#f8fafc" align="center" justify="center" fontSize="11px">+</Flex>
                      <Text color="#111827" fontSize="12px" fontWeight="600">{cell}</Text>
                    </HStack>
                  ) : index === 6 ? (
                    <Box w="fit-content" px="10px" py="5px" rounded="8px" bg={row[8]} color={row[7]} fontSize="10px" fontWeight="700">
                      {cell}
                    </Box>
                  ) : (
                    <Text color="#6b7280" fontSize="11px">{cell}</Text>
                  )}
                </Box>
              )),
            )}
          </Grid>
        </Box>
      </SectionCard>
    </DashboardShell>
  );
}
