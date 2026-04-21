"use client";

import { Box, Button, Flex, Grid, Stack, Text, Input, Select, Card, Badge, HStack } from "@chakra-ui/react";
import { DashboardShell } from "@/components/dashboard-shell";
import { SectionCard, TinyStatBadge } from "@/components/dashboard-page-parts";
import { useState, useEffect } from "react";

interface NutritionEntry {
  _id: string;
  mealType: string;
  foods: Array<{
    name: string;
    quantity: number;
    unit: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  }>;
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFat: number;
  notes: string;
  date: string;
  createdAt: string;
}

export default function NutritionHistoryPage() {
  const [entries, setEntries] = useState<NutritionEntry[]>([]);
  const [filteredEntries, setFilteredEntries] = useState<NutritionEntry[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMealType, setSelectedMealType] = useState<string | null>(null);
  const [selectedDateRange, setSelectedDateRange] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const toast = ();

  useEffect(() => {
    loadNutritionEntries();
  }, []);

  useEffect(() => {
    filterEntries();
  }, [entries, searchTerm, selectedMealType, selectedDateRange]);

  const loadNutritionEntries = async () => {
    try {
      const response = await fetch("/api/nutrition");
      if (response.ok) {
        const data = await response.json();
        setEntries(data.entries);
      }
    } catch (error) {
      console.error("Failed to load nutrition entries");
      toast({
        title: "Error",
        description: "Failed to load nutrition entries",
        status: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const filterEntries = () => {
    let filtered = entries;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(entry =>
        entry.foods.some(food => food.name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        entry.notes.toLowerCase().includes(searchTerm.toLowerCase()) ||
        entry.mealType.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Meal type filter
    if (selectedMealType && selectedMealType !== "all") {
      filtered = filtered.filter(entry => entry.mealType === selectedMealType);
    }

    // Date range filter
    if (selectedDateRange) {
      const now = new Date();
      let startDate: Date;

      switch (selectedDateRange) {
        case "today":
          startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
          break;
        case "week":
          startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          break;
        case "month":
          startDate = new Date(now.getFullYear(), now.getMonth(), 1);
          break;
        default:
          startDate = new Date(0);
      }

      filtered = filtered.filter(entry => new Date(entry.date) >= startDate);
    }

    setFilteredEntries(filtered);
  };

  const handleMealTypeFilter = (mealType: string) => {
    setSelectedMealType(mealType === "All" ? null : mealType.toLowerCase());
  };

  const handleDateFilter = (dateRange: string) => {
    setSelectedDateRange(dateRange === "All Time" ? null : dateRange.toLowerCase());
  };

  const clearAllFilters = () => {
    setSearchTerm("");
    setSelectedMealType(null);
    setSelectedDateRange(null);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  if (loading) {
    return (
      <DashboardShell active="nutrition">
        <SectionCard>
          <Text>Loading nutrition history...</Text>
        </SectionCard>
      </DashboardShell>
    );
  }

  return (
    <DashboardShell active="nutrition">
      <Stack gap="16px">
        <Box>
          <Text color="#111827" fontSize="20px" fontWeight="700" mb="2">Nutrition History</Text>
          <Text color="#9ca3af" fontSize="12px">View and search your logged meals</Text>
        </Box>

        <SectionCard>
          <Flex justify="space-between" wrap="wrap" gap="10px" mb="16px">
            <Input
              placeholder="Search meals or foods"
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
                active={selectedMealType === null && selectedDateRange === null && !searchTerm}
                onClick={clearAllFilters}
              />
              <TinyStatBadge
                label="Breakfast"
                active={selectedMealType === "breakfast"}
                onClick={() => handleMealTypeFilter("Breakfast")}
              />
              <TinyStatBadge
                label="Lunch"
                active={selectedMealType === "lunch"}
                onClick={() => handleMealTypeFilter("Lunch")}
              />
              <TinyStatBadge
                label="Dinner"
                active={selectedMealType === "dinner"}
                onClick={() => handleMealTypeFilter("Dinner")}
              />
              <TinyStatBadge
                label="Snacks"
                active={selectedMealType === "snacks"}
                onClick={() => handleMealTypeFilter("Snacks")}
              />
              <Select
                placeholder="Date Range"
                size="sm"
                w="120px"
                bg="#f8fafc"
                borderColor="#e5e7eb"
                value={selectedDateRange || ""}
                onChange={(e) => handleDateFilter(e.target.value)}
              >
                <option value="today">Today</option>
                <option value="week">This Week</option>
                <option value="month">This Month</option>
                <option value="all">All Time</option>
              </Select>
            </HStack>
          </Flex>

          {filteredEntries.length === 0 ? (
            <Box textAlign="center" py="8">
              <Text color="#9ca3af">No nutrition entries found matching your criteria</Text>
            </Box>
          ) : (
            <Stack gap="4">
              {filteredEntries.map((entry) => (
                <Card key={entry._id} p="4" bg="white" border="1px solid #e5e7eb" borderRadius="12px">
                  <Flex justify="space-between" align="start" mb="3">
                    <Box>
                      <Flex align="center" gap="2" mb="1">
                        <Text color="#111827" fontSize="14px" fontWeight="700" textTransform="capitalize">
                          {entry.mealType}
                        </Text>
                        <Badge colorScheme="red" fontSize="10px" px="2" py="1">
                          {entry.totalCalories} cal
                        </Badge>
                      </Flex>
                      <Text color="#9ca3af" fontSize="12px">{formatDate(entry.date)}</Text>
                    </Box>
                  </Flex>

                  <Stack gap="2" mb="3">
                    {entry.foods.map((food, index) => (
                      <Flex key={index} justify="space-between" align="center">
                        <Text color="#111827" fontSize="12px">
                          {food.name} ({food.quantity}{food.unit})
                        </Text>
                        <Text color="#9ca3af" fontSize="10px">
                          {food.calories} cal
                        </Text>
                      </Flex>
                    ))}
                  </Stack>

                  <Flex justify="space-between" align="center" pt="2" borderTop="1px solid #f3f4f6">
                    <Box>
                      <Text color="#111827" fontSize="12px" fontWeight="600">Totals</Text>
                    </Box>
                    <HStack gap="4">
                      <Text color="#9ca3af" fontSize="10px">P: {entry.totalProtein}g</Text>
                      <Text color="#9ca3af" fontSize="10px">C: {entry.totalCarbs}g</Text>
                      <Text color="#9ca3af" fontSize="10px">F: {entry.totalFat}g</Text>
                    </HStack>
                  </Flex>

                  {entry.notes && (
                    <Box mt="2" pt="2" borderTop="1px solid #f3f4f6">
                      <Text color="#9ca3af" fontSize="10px" fontStyle="italic">
                        {entry.notes}
                      </Text>
                    </Box>
                  )}
                </Card>
              ))}
            </Stack>
          )}
        </SectionCard>
      </Stack>
    </DashboardShell>
  );
}