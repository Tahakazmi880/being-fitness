import { Box, Button, Flex, Grid, Stack, Text } from "@chakra-ui/react";
import { DashboardShell } from "@/components/dashboard-shell";
import { SectionCard, TinyStatBadge, WorkoutTiles } from "@/components/dashboard-page-parts";

export default function WorkoutTopFilterPage() {
  return (
    <DashboardShell active="workout-top-filter">
      <Grid templateColumns={{ base: "1fr", xl: "280px minmax(0,1fr)" }} gap="16px">
        <SectionCard>
          <Text color="#111827" fontSize="20px" fontWeight="800" mb="5">Create Personal Training</Text>
          <Stack gap="4">
            {[
              ["Your Goals", ["Stretch", "Legs", "Yoga", "Boxing", "Running", "Personal", "Arms", "Chest"]],
              ["Price", ["Free", "Premium"]],
              ["Level", ["Beginner", "Medium", "Advanced"]],
              ["Duration", ["0-30 min", "20-30 min", "30-60 min"]],
              ["Equipment", ["Kettlebell", "Dumbbells", "Yoga mat"]],
            ].map(([title, items]) => (
              <Box key={String(title)}>
                <Text color="#111827" fontSize="12px" fontWeight="700" mb="2">{title}</Text>
                <Flex wrap="wrap" gap="8px">
                  {(items as string[]).map((item, index) => (
                    <TinyStatBadge key={item} label={item} active={index === 0} />
                  ))}
                </Flex>
              </Box>
            ))}
            <Grid templateColumns="1fr 1fr" gap="10px" pt="2">
              <Button variant="outline" borderColor="#fecaca" color="#ef4444">Reset</Button>
              <Button bg="#ef4444" color="white">Apply</Button>
            </Grid>
          </Stack>
        </SectionCard>

        <SectionCard>
          <WorkoutTiles />
        </SectionCard>
      </Grid>
    </DashboardShell>
  );
}
