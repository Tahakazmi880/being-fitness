"use client";

import { Box, Button, Flex, Grid, Stack, Text, Input, NumberInput, Textarea, Card } from "@chakra-ui/react";
import { DashboardShell } from "@/components/dashboard-shell";
import { SectionCard } from "@/components/dashboard-page-parts";
import { useState } from "react";

interface Measurement {
  name: string;
  value: number;
  unit: string;
}

export default function LogProgressPage() {
  const [weight, setWeight] = useState<number | undefined>();
  const [bodyFat, setBodyFat] = useState<number | undefined>();
  const [measurements, setMeasurements] = useState<Measurement[]>([{ name: "", value: 0, unit: "cm" }]);
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const toast = ();

  const addMeasurement = () => {
    setMeasurements([...measurements, { name: "", value: 0, unit: "cm" }]);
  };

  const updateMeasurement = (index: number, field: keyof Measurement, value: string | number) => {
    const updated = [...measurements];
    updated[index] = { ...updated[index], [field]: value };
    setMeasurements(updated);
  };

  const removeMeasurement = (index: number) => {
    setMeasurements(measurements.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    if (measurements.some(m => !m.name.trim())) {
      toast({ title: "Error", description: "All measurements must have names", status: "error" });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/progress", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          weight,
          bodyFat,
          measurements: measurements.filter(m => m.name.trim()),
          notes,
        }),
      });

      if (!response.ok) throw new Error("Failed to log progress");

      toast({ title: "Success", description: "Progress logged successfully", status: "success" });
      // Reset form
      setWeight(undefined);
      setBodyFat(undefined);
      setMeasurements([{ name: "", value: 0, unit: "cm" }]);
      setNotes("");
    } catch (error) {
      toast({ title: "Error", description: "Failed to log progress", status: "error" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardShell active="progress">
      <Grid templateColumns={{ base: "1fr", xl: "1fr 1fr 0.9fr" }} gap="16px">
        <SectionCard>
          <Text color="#111827" fontSize="14px" fontWeight="700" mb="2">Log Progress</Text>
          <Text color="#9ca3af" fontSize="11px" mb="5">Track your fitness progress over time</Text>

          <Stack gap="4">
            <Box>
              <Text color="#111827" fontSize="12px" fontWeight="700" mb="2">Weight (kg)</Text>
              <NumberInput value={weight || ""} onChange={(_, value) => setWeight(value || undefined)} min={0} precision={1}>
                <NumberInput.Field bg="#f8fafc" borderColor="#e5e7eb" placeholder="Optional" />
              </NumberInput>
            </Box>

            <Box>
              <Text color="#111827" fontSize="12px" fontWeight="700" mb="2">Body Fat (%)</Text>
              <NumberInput value={bodyFat || ""} onChange={(_, value) => setBodyFat(value || undefined)} min={0} max={100} precision={1}>
                <NumberInput.Field bg="#f8fafc" borderColor="#e5e7eb" placeholder="Optional" />
              </NumberInput>
            </Box>

            <Box>
              <Text color="#111827" fontSize="12px" fontWeight="700" mb="2">Notes</Text>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="How do you feel? Any observations?"
                bg="#f8fafc"
                borderColor="#e5e7eb"
                rows={3}
              />
            </Box>
          </Stack>
        </SectionCard>

        <SectionCard>
          <Text color="#111827" fontSize="14px" fontWeight="700" mb="4">Body Measurements</Text>

          <Stack gap="4">
            {measurements.map((measurement, index) => (
              <Card key={index} p="4" border="1px solid #e5e7eb">
                <Flex justify="space-between" mb="3">
                  <Text color="#111827" fontSize="12px" fontWeight="700">Measurement {index + 1}</Text>
                  {measurements.length > 1 && (
                    <Button size="xs" colorScheme="red" variant="outline" onClick={() => removeMeasurement(index)}>
                      Remove
                    </Button>
                  )}
                </Flex>

                <Stack gap="3">
                  <Input
                    placeholder="Measurement name (e.g., Chest, Waist, Biceps)"
                    value={measurement.name}
                    onChange={(e) => updateMeasurement(index, "name", e.target.value)}
                    bg="#f8fafc"
                    borderColor="#e5e7eb"
                    size="sm"
                  />

                  <Grid templateColumns="repeat(2, 1fr)" gap="2">
                    <Box>
                      <Text fontSize="10px" color="#6b7280" mb="1">Value</Text>
                      <NumberInput value={measurement.value} onChange={(_, value) => updateMeasurement(index, "value", value)} min={0} precision={1}>
                        <NumberInput.Field bg="#f8fafc" borderColor="#e5e7eb" size="sm" />
                      </NumberInput>
                    </Box>
                    <Box>
                      <Text fontSize="10px" color="#6b7280" mb="1">Unit</Text>
                      <Input
                        value={measurement.unit}
                        onChange={(e) => updateMeasurement(index, "unit", e.target.value)}
                        bg="#f8fafc"
                        borderColor="#e5e7eb"
                        size="sm"
                        placeholder="cm"
                      />
                    </Box>
                  </Grid>
                </Stack>
              </Card>
            ))}

            <Button onClick={addMeasurement} colorScheme="blue" variant="outline" w="full">
              Add Measurement
            </Button>
          </Stack>
        </SectionCard>

        <SectionCard>
          <Text color="#111827" fontSize="14px" fontWeight="700" mb="4">Progress Summary</Text>

          <Stack gap="4">
            <Box rounded="12px" bg="#f8fafc" p="12px" textAlign="center">
              <Text color="#111827" fontWeight="700" fontSize="18px">{weight || "Not set"}</Text>
              <Text color="#9ca3af" fontSize="10px">Current Weight (kg)</Text>
            </Box>

            <Box rounded="12px" bg="#f8fafc" p="12px" textAlign="center">
              <Text color="#111827" fontWeight="700" fontSize="18px">{bodyFat ? `${bodyFat}%` : "Not set"}</Text>
              <Text color="#9ca3af" fontSize="10px">Body Fat</Text>
            </Box>

            <Box rounded="12px" bg="#f8fafc" p="12px" textAlign="center">
              <Text color="#111827" fontWeight="700" fontSize="13px">{measurements.filter(m => m.name.trim()).length}</Text>
              <Text color="#9ca3af" fontSize="10px">Measurements</Text>
            </Box>

            <Box rounded="12px" bg="#f8fafc" p="12px">
              <Text color="#111827" fontSize="12px" fontWeight="700" mb="2">Today's Notes</Text>
              <Text color="#9ca3af" fontSize="11px">{notes || "No notes added"}</Text>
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
            Log Progress
          </Button>
        </SectionCard>
      </Grid>
    </DashboardShell>
  );
}