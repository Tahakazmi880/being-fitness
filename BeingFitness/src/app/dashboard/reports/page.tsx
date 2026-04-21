"use client";

import { Box, Button, Flex, Stack, Text, Select, Card, Grid, Badge, HStack, VStack } from "@chakra-ui/react";
import { DashboardShell } from "@/components/dashboard-shell";
import { SectionCard } from "@/components/dashboard-page-parts";
import { useState } from "react";

interface ReportData {
  workouts: any[];
  nutrition: any[];
  progress: any[];
  goals: any[];
}

export default function ReportsPage() {
  const [reportType, setReportType] = useState("workouts");
  const [dateRange, setDateRange] = useState("month");
  const [exportFormat, setExportFormat] = useState("pdf");
  const [loading, setLoading] = useState(false);
  const toast = ();

  const generateReport = async () => {
    setLoading(true);
    try {
      const response = await fetch(`/api/reports?type=${reportType}&range=${dateRange}&format=${exportFormat}`);
      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${reportType}-report-${dateRange}.${exportFormat}`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);

        toast({
          title: "Success",
          description: "Report generated and downloaded successfully",
          status: "success",
        });
      } else {
        throw new Error("Failed to generate report");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate report",
        status: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const reportTypes = [
    {
      value: "workouts",
      label: "Workout Report",
      description: "Summary of your workout sessions, exercises, and progress",
      icon: "💪",
    },
    {
      value: "nutrition",
      label: "Nutrition Report",
      description: "Detailed breakdown of your meals, calories, and macros",
      icon: "🥗",
    },
    {
      value: "progress",
      label: "Progress Report",
      description: "Track your fitness journey with charts and metrics",
      icon: "📈",
    },
    {
      value: "goals",
      label: "Goals Report",
      description: "Achievement summary and goal completion analysis",
      icon: "🎯",
    },
    {
      value: "comprehensive",
      label: "Comprehensive Report",
      description: "Complete overview of all your fitness data",
      icon: "📊",
    },
  ];

  const dateRanges = [
    { value: "week", label: "This Week" },
    { value: "month", label: "This Month" },
    { value: "quarter", label: "This Quarter" },
    { value: "year", label: "This Year" },
    { value: "all", label: "All Time" },
  ];

  const exportFormats = [
    { value: "pdf", label: "PDF Document" },
    { value: "csv", label: "CSV Spreadsheet" },
    { value: "json", label: "JSON Data" },
  ];

  const selectedReport = reportTypes.find(type => type.value === reportType);

  return (
    <DashboardShell active="reports">
      <Stack gap="16px">
        <Box>
          <Text color="#111827" fontSize="20px" fontWeight="700" mb="2">Reports & Analytics</Text>
          <Text color="#9ca3af" fontSize="12px">Generate detailed reports of your fitness journey</Text>
        </Box>

        <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap="16px">
          {/* Report Configuration */}
          <SectionCard>
            <Text color="#111827" fontSize="16px" fontWeight="700" mb="4">Report Configuration</Text>

            <Stack gap="4">
              <Box>
                <Text color="#111827" fontSize="12px" fontWeight="600" mb="2">Report Type</Text>
                <Select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  bg="#f8fafc"
                  borderColor="#e5e7eb"
                >
                  {reportTypes.map((type) => (
                    <option key={type.value} value={type.value}>
                      {type.icon} {type.label}
                    </option>
                  ))}
                </Select>
              </Box>

              <Box>
                <Text color="#111827" fontSize="12px" fontWeight="600" mb="2">Date Range</Text>
                <Select
                  value={dateRange}
                  onChange={(e) => setDateRange(e.target.value)}
                  bg="#f8fafc"
                  borderColor="#e5e7eb"
                >
                  {dateRanges.map((range) => (
                    <option key={range.value} value={range.value}>
                      {range.label}
                    </option>
                  ))}
                </Select>
              </Box>

              <Box>
                <Text color="#111827" fontSize="12px" fontWeight="600" mb="2">Export Format</Text>
                <Select
                  value={exportFormat}
                  onChange={(e) => setExportFormat(e.target.value)}
                  bg="#f8fafc"
                  borderColor="#e5e7eb"
                >
                  {exportFormats.map((format) => (
                    <option key={format.value} value={format.value}>
                      {format.label}
                    </option>
                  ))}
                </Select>
              </Box>

              <Button
                colorScheme="red"
                onClick={generateReport}
                isLoading={loading}
                loadingText="Generating..."
                w="full"
              >
                Generate & Download Report
              </Button>
            </Stack>
          </SectionCard>

          {/* Report Preview */}
          <SectionCard>
            <Text color="#111827" fontSize="16px" fontWeight="700" mb="4">Report Preview</Text>

            {selectedReport && (
              <Card p="4" bg="#f8fafc" border="1px solid #e5e7eb">
                <VStack align="start" gap="3">
                  <HStack>
                    <Text fontSize="24px">{selectedReport.icon}</Text>
                    <Box>
                      <Text color="#111827" fontSize="14px" fontWeight="700">
                        {selectedReport.label}
                      </Text>
                      <Badge colorScheme="red" fontSize="10px">
                        {dateRanges.find(r => r.value === dateRange)?.label}
                      </Badge>
                    </Box>
                  </HStack>

                  <Text color="#6b7280" fontSize="12px">
                    {selectedReport.description}
                  </Text>

                  <Box w="full">
                    <Text color="#111827" fontSize="12px" fontWeight="600" mb="2">
                      What's Included:
                    </Text>
                    <VStack align="start" gap="1">
                      {reportType === "workouts" && (
                        <>
                          <Text color="#6b7280" fontSize="11px">• Workout sessions and duration</Text>
                          <Text color="#6b7280" fontSize="11px">• Exercises performed</Text>
                          <Text color="#6b7280" fontSize="11px">• Progress metrics</Text>
                          <Text color="#6b7280" fontSize="11px">• Workout frequency analysis</Text>
                        </>
                      )}
                      {reportType === "nutrition" && (
                        <>
                          <Text color="#6b7280" fontSize="11px">• Daily calorie intake</Text>
                          <Text color="#6b7280" fontSize="11px">• Macronutrient breakdown</Text>
                          <Text color="#6b7280" fontSize="11px">• Meal timing analysis</Text>
                          <Text color="#6b7280" fontSize="11px">• Nutritional goals tracking</Text>
                        </>
                      )}
                      {reportType === "progress" && (
                        <>
                          <Text color="#6b7280" fontSize="11px">• Weight and measurements</Text>
                          <Text color="#6b7280" fontSize="11px">• Performance metrics</Text>
                          <Text color="#6b7280" fontSize="11px">• Progress charts</Text>
                          <Text color="#6b7280" fontSize="11px">• Trend analysis</Text>
                        </>
                      )}
                      {reportType === "goals" && (
                        <>
                          <Text color="#6b7280" fontSize="11px">• Goal completion status</Text>
                          <Text color="#6b7280" fontSize="11px">• Achievement timeline</Text>
                          <Text color="#6b7280" fontSize="11px">• Success rate analysis</Text>
                          <Text color="#6b7280" fontSize="11px">• Future goal recommendations</Text>
                        </>
                      )}
                      {reportType === "comprehensive" && (
                        <>
                          <Text color="#6b7280" fontSize="11px">• All workout data</Text>
                          <Text color="#6b7280" fontSize="11px">• Complete nutrition log</Text>
                          <Text color="#6b7280" fontSize="11px">• Progress tracking</Text>
                          <Text color="#6b7280" fontSize="11px">• Goal achievements</Text>
                        </>
                      )}
                    </VStack>
                  </Box>
                </VStack>
              </Card>
            )}
          </SectionCard>
        </Grid>

        {/* Quick Stats */}
        <SectionCard>
          <Text color="#111827" fontSize="16px" fontWeight="700" mb="4">Quick Statistics</Text>

          <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }} gap="4">
            <Card p="4" bg="#f8fafc" textAlign="center">
              <Text color="#ef4444" fontSize="20px" fontWeight="700">24</Text>
              <Text color="#6b7280" fontSize="12px">Workouts This Month</Text>
            </Card>
            <Card p="4" bg="#f8fafc" textAlign="center">
              <Text color="#ef4444" fontSize="20px" fontWeight="700">2,450</Text>
              <Text color="#6b7280" fontSize="12px">Calories Logged</Text>
            </Card>
            <Card p="4" bg="#f8fafc" textAlign="center">
              <Text color="#ef4444" fontSize="20px" fontWeight="700">85%</Text>
              <Text color="#6b7280" fontSize="12px">Goal Completion</Text>
            </Card>
            <Card p="4" bg="#f8fafc" textAlign="center">
              <Text color="#ef4444" fontSize="20px" fontWeight="700">5.2</Text>
              <Text color="#6b7280" fontSize="12px">Avg Session (hrs)</Text>
            </Card>
          </Grid>
        </SectionCard>
      </Stack>
    </DashboardShell>
  );
}