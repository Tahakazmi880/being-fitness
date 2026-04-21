import { Box, Flex, Grid, HStack, Stack, Text } from "@chakra-ui/react";
import Image from "next/image";
import { DashboardShell } from "@/components/dashboard-shell";
import { SearchBarRow, SectionCard } from "@/components/dashboard-page-parts";

const menuItems = [
  { title: "Lean & Green", tag: "Dinner", meta: "400 Cal", carbs: "40g Carbs", protein: "35g Protein", fats: "15g Fats" },
  { title: "Power Protein", tag: "Breakfast", meta: "350 Cal", carbs: "10g Carbs", protein: "25g Protein", fats: "20g Fats" },
  { title: "Vegan Energy Boost", tag: "Lunch", meta: "600 Cal", carbs: "45g Carbs", protein: "15g Protein", fats: "18g Fats" },
];

const sideMenu = [
  "Grilled Steak with Sweet Potato Fries",
  "Quinoa and Black Bean Stuffed Peppers",
  "Avocado Toast With Poached Eggs",
];

export default function DietPlanMenuPage() {
  return (
    <DashboardShell active="diet-menu">
      <Grid templateColumns={{ base: "1fr", xl: "1.4fr 0.9fr" }} gap="16px">
        <SectionCard>
          <SearchBarRow buttonLabel="Add Menu" />
          <Stack gap="14px">
            {menuItems.map((item) => (
              <Flex key={item.title} gap="14px" rounded="18px" border="1px solid #eef2f7" p="12px" direction={{ base: "column", md: "row" }}>
                <Box rounded="14px" overflow="hidden" bg="#eef2f7" minW={{ md: "140px" }} h={{ base: "160px", md: "120px" }} position="relative">
                  <Image src="/hero-athlete.png" alt={item.title} fill style={{ objectFit: "cover" }} />
                </Box>
                <Flex justify="space-between" gap="12px" flex="1" direction={{ base: "column", lg: "row" }}>
                  <Stack gap="2" flex="1">
                    <Box w="fit-content" px="8px" py="4px" rounded="8px" bg="#dbeafe" color="#3b82f6" fontSize="10px" fontWeight="700">{item.tag}</Box>
                    <Text color="#111827" fontWeight="800" fontSize="20px">{item.title}</Text>
                    <Text color="#9ca3af" fontSize="11px">Healthy Score 90/100</Text>
                    <HStack gap="5px" mt="2">
                      {Array.from({ length: 10 }).map((_, index) => (
                        <Box key={index} w="8px" h="8px" rounded="full" bg={index < 8 ? "#f59e0b" : "#e5e7eb"} />
                      ))}
                    </HStack>
                  </Stack>
                  <Stack minW={{ lg: "150px" }} gap="6px" rounded="14px" bg="#f8fafc" p="12px">
                    <Text fontSize="11px" color="#6b7280">{item.meta}</Text>
                    <Text fontSize="11px" color="#6b7280">{item.carbs}</Text>
                    <Text fontSize="11px" color="#6b7280">{item.protein}</Text>
                    <Text fontSize="11px" color="#6b7280">{item.fats}</Text>
                  </Stack>
                </Flex>
              </Flex>
            ))}
          </Stack>
        </SectionCard>

        <Stack gap="16px">
          <SectionCard>
            <Text color="#111827" fontSize="14px" fontWeight="700" mb="4">Popular Menu</Text>
            <Stack gap="12px">
              {sideMenu.map((item) => (
                <Flex key={item} gap="10px" rounded="14px" border="1px solid #eef2f7" p="10px">
                  <Box rounded="12px" overflow="hidden" w="64px" h="64px" bg="#eef2f7" position="relative">
                    <Image src="/hero-athlete.png" alt={item} fill style={{ objectFit: "cover" }} />
                  </Box>
                  <Stack gap="2">
                    <Text color="#111827" fontSize="12px" fontWeight="700">{item}</Text>
                    <HStack gap="8px">
                      <Text fontSize="10px" color="#9ca3af">4.9/5</Text>
                      <Box px="8px" py="3px" rounded="8px" bg="#fff1f2" color="#ef4444" fontSize="9px" fontWeight="700">Dinner</Box>
                    </HStack>
                  </Stack>
                </Flex>
              ))}
            </Stack>
          </SectionCard>

          <SectionCard>
            <Text color="#111827" fontSize="14px" fontWeight="700" mb="4">Recommended Menu</Text>
            <Stack gap="12px">
              {["Overnight Oats with Almond Butter and Banana", "Grilled Chicken and Veggie Skewers"].map((item) => (
                <Flex key={item} gap="10px" rounded="14px" border="1px solid #eef2f7" p="10px" direction={{ base: "column", md: "row" }}>
                  <Box rounded="12px" overflow="hidden" w={{ base: "100%", md: "84px" }} h="72px" bg="#eef2f7" position="relative">
                    <Image src="/hero-athlete.png" alt={item} fill style={{ objectFit: "cover" }} />
                  </Box>
                  <Stack gap="2">
                    <Text color="#111827" fontSize="12px" fontWeight="700">{item}</Text>
                    <HStack gap="8px" wrap="wrap">
                      {["400 Cal", "50g Carbs", "12g Protein", "16g Fats"].map((meta) => (
                        <Text key={meta} fontSize="10px" color="#9ca3af">{meta}</Text>
                      ))}
                    </HStack>
                  </Stack>
                </Flex>
              ))}
            </Stack>
          </SectionCard>
        </Stack>
      </Grid>
    </DashboardShell>
  );
}
