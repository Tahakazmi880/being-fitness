import { Box, Flex, Grid, HStack, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import { DashboardShell } from "@/components/dashboard-shell";
import { NutritionBox, SectionCard } from "@/components/dashboard-page-parts";

const instructions = [
  "Prep the ingredients",
  "Cook the Turkey Bacon",
  "Saute the Spinach",
  "Scramble the Eggs",
  "Assemble and Serve",
];

export default function DietPlanDetailPage() {
  return (
    <DashboardShell active="diet-detail">
      <Grid templateColumns={{ base: "1fr", xl: "1.35fr 0.8fr" }} gap="16px">
        <SectionCard>
          <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap="14px" mb="5">
            {[1, 2].map((image) => (
              <Box key={image} rounded="18px" overflow="hidden" bg="#eef2f7" h={{ base: "200px", md: "220px" }} position="relative">
                <Image src="/hero-athlete.png" alt="Meal" fill style={{ objectFit: "cover" }} />
              </Box>
            ))}
          </Grid>

          <HStack justify="space-between" align="start" mb="4" wrap="wrap">
            <Stack gap="2">
              <Box w="fit-content" px="8px" py="4px" rounded="8px" bg="#fff1f2" color="#ef4444" fontSize="10px" fontWeight="700">Breakfast</Box>
              <Text color="#111827" fontSize={{ base: "24px", md: "28px" }} fontWeight="800">Scrambled Eggs with Turkey Bacon and Sauteed Spinach</Text>
              <Text color="#9ca3af" fontSize="11px" maxW="64ch">This nutritious breakfast combines high-quality protein and healthy fats to fuel your day.</Text>
            </Stack>
            <Text color="#9ca3af" fontSize="11px">4.8/5 (+220 reviews)</Text>
          </HStack>

          <Grid templateColumns={{ base: "repeat(2, 1fr)", md: "repeat(4, 1fr)" }} gap="10px" mb="6">
            {["Eat Time 8:00 AM", "Prep Time 5 minutes", "Cook Time 10 minutes", "Difficulty Medium"].map((item) => (
              <Box key={item} rounded="12px" bg="#f8fafc" p="12px">
                <Text color="#9ca3af" fontSize="10px">{item}</Text>
              </Box>
            ))}
          </Grid>

          <Grid templateColumns={{ base: "1fr", lg: "1.2fr 0.9fr" }} gap="18px">
            <Stack gap="12px">
              <Text color="#111827" fontSize="14px" fontWeight="700">Directions</Text>
              {instructions.map((item, index) => (
                <HStack key={item} align="start" gap="10px">
                  <Flex w="22px" h="22px" rounded="full" bg="#fee2e2" color="#ef4444" align="center" justify="center" fontSize="10px" fontWeight="800">{index + 1}</Flex>
                  <Stack gap="1">
                    <Text color="#111827" fontSize="12px" fontWeight="700">{item}</Text>
                    <Text color="#9ca3af" fontSize="11px">Follow the step carefully for better flavor and texture.</Text>
                  </Stack>
                </HStack>
              ))}
            </Stack>

            <Stack gap="16px">
              <Box>
                <Text color="#111827" fontSize="14px" fontWeight="700" mb="3">Tools and Equipments</Text>
                <Stack gap="2">
                  {["Non-stick skillet", "Spatula", "Mixing bowl", "Fork", "Measuring spoons"].map((tool) => (
                    <HStack key={tool}>
                      <Box w="12px" h="12px" rounded="full" bg="#fecaca" />
                      <Text color="#6b7280" fontSize="12px">{tool}</Text>
                    </HStack>
                  ))}
                </Stack>
              </Box>
              <Box>
                <Text color="#111827" fontSize="14px" fontWeight="700" mb="3">Notes</Text>
                <Stack gap="2">
                  {["For a lower-calorie option, substitute olive oil", "Add herbs or cheese for extra flavor"].map((note) => (
                    <HStack key={note} align="start">
                      <Box w="12px" h="12px" rounded="full" bg="#fecaca" mt="4px" />
                      <Text color="#6b7280" fontSize="12px">{note}</Text>
                    </HStack>
                  ))}
                </Stack>
              </Box>
            </Stack>
          </Grid>
        </SectionCard>

        <Stack gap="16px">
          <SectionCard>
            <Grid templateColumns="repeat(4, 1fr)" gap="10px" mb="5">
              {["Calories 350 g", "Protein 25 g", "Carbs 10 g", "Fats 20 g"].map((item) => {
                const parts = item.split(" ");
                return (
                  <Box key={item} rounded="12px" bg="#ef4444" color="white" p="10px" textAlign="center">
                    <Text fontSize="10px">{parts[0]}</Text>
                    <Text fontSize="18px" fontWeight="800">{parts[1]}</Text>
                    <Text fontSize="10px">{parts[2]}</Text>
                  </Box>
                );
              })}
            </Grid>
            <HStack justify="space-between" mb="4">
              <Text color="#9ca3af" fontSize="11px">Eat Time 8:00 AM</Text>
              <HStack>
                <Box w="60px" h="8px" bg="#fee2e2" rounded="full" overflow="hidden">
                  <Box w="35%" h="full" bg="#ef4444" rounded="full" />
                </Box>
                <Text color="#6b7280" fontSize="11px">1</Text>
              </HStack>
            </HStack>
            <Text color="#111827" fontSize="14px" fontWeight="700" mb="3">Ingredients</Text>
            <Stack gap="3">
              {["2 large eggs", "2 slices of turkey bacon", "1 tsp fresh spinach", "1 tbsp olive oil", "Salt and pepper to taste"].map((item) => (
                <HStack key={item}>
                  <Box w="12px" h="12px" rounded="full" bg="#fecaca" />
                  <Text color="#6b7280" fontSize="12px">{item}</Text>
                </HStack>
              ))}
            </Stack>
          </SectionCard>
          <NutritionBox />
        </Stack>
      </Grid>
    </DashboardShell>
  );
}
