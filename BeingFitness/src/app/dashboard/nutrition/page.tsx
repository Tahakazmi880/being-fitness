"use client";

import { Box, Button, Flex, Grid, Stack, Text, Input, NumberInput, Select, Textarea, Card } from "@chakra-ui/react";
import { DashboardShell } from "@/components/dashboard-shell";
import { SectionCard } from "@/components/dashboard-page-parts";
import { useState } from "react";

interface FoodItem {
  name: string;
  quantity: number;
  unit: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export default function NutritionPage() {
  const [mealType, setMealType] = useState("breakfast");
  const [foods, setFoods] = useState<FoodItem[]>([{ name: "", quantity: 0, unit: "g", calories: 0, protein: 0, carbs: 0, fat: 0 }]);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const toast = ();

  const addFood = () => {
    setFoods([...foods, { name: "", quantity: 0, unit: "g", calories: 0, protein: 0, carbs: 0, fat: 0 }]);
  };

  const updateFood = (index: number, field: keyof FoodItem, value: string | number) => {
    const updated = [...foods];
    updated[index] = { ...updated[index], [field]: value };
    setFoods(updated);
  };

  const removeFood = (index: number) => {
    setFoods(foods.filter((_, i) => i !== index));
  };

  const calculateTotals = () => {
    return foods.reduce(
      (totals, food) => ({
        calories: totals.calories + food.calories,
        protein: totals.protein + food.protein,
        carbs: totals.carbs + food.carbs,
        fat: totals.fat + food.fat,
      }),
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );
  };

  const handleSubmit = async () => {
    if (foods.some(f => !f.name.trim())) {
      toast({ title: "Error", description: "All food items must have names", status: "error" });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/nutrition", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          mealType,
          foods,
          notes,
        }),
      });

      if (!response.ok) throw new Error("Failed to log nutrition");

      toast({ title: "Success", description: "Nutrition logged successfully", status: "success" });
      // Reset form
      setFoods([{ name: "", quantity: 0, unit: "g", calories: 0, protein: 0, carbs: 0, fat: 0 }]);
      setNotes("");
    } catch (error) {
      toast({ title: "Error", description: "Failed to log nutrition", status: "error" });
    } finally {
      setLoading(false);
    }
  };

  const totals = calculateTotals();

  return (
    <DashboardShell active="nutrition">
      <Grid templateColumns={{ base: "1fr", xl: "1fr 1fr 0.9fr" }} gap="16px">
        <SectionCard>
          <Text color="#111827" fontSize="14px" fontWeight="700" mb="2">Log Nutrition</Text>
          <Text color="#9ca3af" fontSize="11px" mb="5">Track your daily food intake and nutritional information</Text>

          <Stack gap="4">
            <Box>
              <Text color="#111827" fontSize="12px" fontWeight="700" mb="2">Meal Type</Text>
              <Select value={mealType} onChange={(e) => setMealType(e.target.value)} bg="#f8fafc" borderColor="#e5e7eb">
                <option value="breakfast">Breakfast</option>
                <option value="lunch">Lunch</option>
                <option value="dinner">Dinner</option>
                <option value="snacks">Snacks</option>
              </Select>
            </Box>

            <Box>
              <Text color="#111827" fontSize="12px" fontWeight="700" mb="2">Notes</Text>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Additional notes"
                bg="#f8fafc"
                borderColor="#e5e7eb"
                rows={3}
              />
            </Box>
          </Stack>
        </SectionCard>

        <SectionCard>
          <Text color="#111827" fontSize="14px" fontWeight="700" mb="4">Food Items</Text>

          <Stack gap="4">
            {foods.map((food, index) => (
              <Card key={index} p="4" border="1px solid #e5e7eb">
                <Flex justify="space-between" mb="3">
                  <Text color="#111827" fontSize="12px" fontWeight="700">Food {index + 1}</Text>
                  {foods.length > 1 && (
                    <Button size="xs" colorScheme="red" variant="outline" onClick={() => removeFood(index)}>
                      Remove
                    </Button>
                  )}
                </Flex>

                <Stack gap="3">
                  <Input
                    placeholder="Food name"
                    value={food.name}
                    onChange={(e) => updateFood(index, "name", e.target.value)}
                    bg="#f8fafc"
                    borderColor="#e5e7eb"
                    size="sm"
                  />

                  <Grid templateColumns="repeat(2, 1fr)" gap="2">
                    <Box>
                      <Text fontSize="10px" color="#6b7280" mb="1">Quantity</Text>
                      <NumberInput value={food.quantity} onChange={(_, value) => updateFood(index, "quantity", value)} min={0}>
                        <NumberInput.Field bg="#f8fafc" borderColor="#e5e7eb" size="sm" />
                      </NumberInput>
                    </Box>
                    <Box>
                      <Text fontSize="10px" color="#6b7280" mb="1">Unit</Text>
                      <Select value={food.unit} onChange={(e) => updateFood(index, "unit", e.target.value)} bg="#f8fafc" borderColor="#e5e7eb" size="sm">
                        <option value="g">g</option>
                        <option value="kg">kg</option>
                        <option value="ml">ml</option>
                        <option value="l">l</option>
                        <option value="cup">cup</option>
                        <option value="tbsp">tbsp</option>
                        <option value="tsp">tsp</option>
                      </Select>
                    </Box>
                  </Grid>

                  <Grid templateColumns="repeat(4, 1fr)" gap="2">
                    <Box>
                      <Text fontSize="10px" color="#6b7280" mb="1">Calories</Text>
                      <NumberInput value={food.calories} onChange={(_, value) => updateFood(index, "calories", value)} min={0}>
                        <NumberInput.Field bg="#f8fafc" borderColor="#e5e7eb" size="sm" />
                      </NumberInput>
                    </Box>
                    <Box>
                      <Text fontSize="10px" color="#6b7280" mb="1">Protein (g)</Text>
                      <NumberInput value={food.protein} onChange={(_, value) => updateFood(index, "protein", value)} min={0}>
                        <NumberInput.Field bg="#f8fafc" borderColor="#e5e7eb" size="sm" />
                      </NumberInput>
                    </Box>
                    <Box>
                      <Text fontSize="10px" color="#6b7280" mb="1">Carbs (g)</Text>
                      <NumberInput value={food.carbs} onChange={(_, value) => updateFood(index, "carbs", value)} min={0}>
                        <NumberInput.Field bg="#f8fafc" borderColor="#e5e7eb" size="sm" />
                      </NumberInput>
                    </Box>
                    <Box>
                      <Text fontSize="10px" color="#6b7280" mb="1">Fat (g)</Text>
                      <NumberInput value={food.fat} onChange={(_, value) => updateFood(index, "fat", value)} min={0}>
                        <NumberInput.Field bg="#f8fafc" borderColor="#e5e7eb" size="sm" />
                      </NumberInput>
                    </Box>
                  </Grid>
                </Stack>
              </Card>
            ))}

            <Button onClick={addFood} colorScheme="blue" variant="outline" w="full">
              Add Food Item
            </Button>
          </Stack>
        </SectionCard>

        <SectionCard>
          <Text color="#111827" fontSize="14px" fontWeight="700" mb="4">Nutrition Summary</Text>

          <Stack gap="4">
            <Box rounded="12px" bg="#f8fafc" p="12px" textAlign="center">
              <Text color="#111827" fontWeight="700" fontSize="18px">{totals.calories}</Text>
              <Text color="#9ca3af" fontSize="10px">Total Calories</Text>
            </Box>

            <Grid templateColumns="repeat(3, 1fr)" gap="2">
              <Box rounded="12px" bg="#f8fafc" p="8px" textAlign="center">
                <Text color="#111827" fontWeight="700" fontSize="14px">{totals.protein}g</Text>
                <Text color="#9ca3af" fontSize="9px">Protein</Text>
              </Box>
              <Box rounded="12px" bg="#f8fafc" p="8px" textAlign="center">
                <Text color="#111827" fontWeight="700" fontSize="14px">{totals.carbs}g</Text>
                <Text color="#9ca3af" fontSize="9px">Carbs</Text>
              </Box>
              <Box rounded="12px" bg="#f8fafc" p="8px" textAlign="center">
                <Text color="#111827" fontWeight="700" fontSize="14px">{totals.fat}g</Text>
                <Text color="#9ca3af" fontSize="9px">Fat</Text>
              </Box>
            </Grid>

            <Box rounded="12px" bg="#f8fafc" p="12px" textAlign="center">
              <Text color="#111827" fontWeight="700" fontSize="13px">{foods.length}</Text>
              <Text color="#9ca3af" fontSize="10px">Food Items</Text>
            </Box>
          </Stack>

          <Button
            mt="6"
            colorScheme="red"
            w="full"
            onClick={handleSubmit}
            isLoading={loading}
            loadingText="Logging..."
          >
            Log Nutrition
          </Button>
        </SectionCard>
      </Grid>
    </DashboardShell>
  );
}