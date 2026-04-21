"use client";

import {
  Box,
  Flex,
  Grid,
  Stack,
  Text,
  Spinner,
  Alert,
  AlertIcon,
  Button,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";

// Types
interface AnalyticsData {
  workoutStats: {
    totalWorkouts: number;
    totalDuration: number;
    totalCalories: number;
    completedWorkouts: number;
    categoryBreakdown: Record<string, number>;
    weeklyData: Array<{ week: string; count: number }>;
  };
  nutritionStats: {
    totalEntries: number;
    totalCalories: number;
    totalProtein: number;
    totalCarbs: number;
    totalFat: number;
    mealTypeBreakdown: Record<string, number>;
    dailyCalories: Array<{ date: string; value: number }>;
  };
  progressStats: {
    totalEntries: number;
    weightData: Array<{ date: Date; weight: number }>;
    bodyFatData: Array<{ date: Date; bodyFat: number }>;
    latestWeight?: number;
    latestBodyFat?: number;
  };
}

// ---------------------------
// Custom Visual Components
// ---------------------------
const AnatomySvg = () => (
  <Flex justify="space-evenly" align="center" w="100%" h="100%" minH="240px">
    {/* Front Body */}
    <Box position="relative" w="45%" maxW="160px">
      <svg viewBox="0 0 100 240" style={{ width: '100%', height: '100%' }}>
        {/* Head */}
        <rect x="42" y="10" width="16" height="22" rx="8" fill="#fcd34d" stroke="#111" strokeWidth="1" />
        {/* Neck */}
        <rect x="46" y="30" width="8" height="10" fill="#fcd34d" stroke="#111" strokeWidth="1" />
        {/* Torso/Chest/Abs */}
        <path d="M30 38 h40 v45 q0 12 -20 12 q-20 0 -20 -12 z" fill="#f59e0b" stroke="#111" strokeWidth="1" />
        {/* Pectorals Highlight */}
        <path d="M32 40 h17 v15 q-8 5 -17 -5 z" fill="#ef4444" />
        <path d="M51 40 h17 l0 10 q-9 10 -17 -5 z" fill="#f59e0b" />
        {/* Abs outline */}
        <path d="M42 55 h16 l-2 25 h-12 z" fill="#fcd34d" stroke="#111" strokeWidth="1" />

        {/* Shoulders / Upper Arms */}
        <rect x="18" y="39" width="14" height="20" rx="7" fill="#ef4444" stroke="#111" strokeWidth="1" /> {/* Left Delt Highlighted */}
        <rect x="68" y="39" width="14" height="20" rx="7" fill="#fcd34d" stroke="#111" strokeWidth="1" />
        <rect x="15" y="55" width="12" height="35" rx="6" fill="#fcd34d" stroke="#111" strokeWidth="1" />
        <rect x="73" y="55" width="12" height="35" rx="6" fill="#fcd34d" stroke="#111" strokeWidth="1" />
        
        {/* Lower Arms */}
        <rect x="13" y="85" width="10" height="35" rx="5" fill="#fcd34d" stroke="#111" strokeWidth="1" />
        <rect x="77" y="85" width="10" height="35" rx="5" fill="#fcd34d" stroke="#111" strokeWidth="1" />
        
        {/* Legs / Thighs */}
        <rect x="33" y="103" width="15" height="55" rx="7" fill="#f59e0b" stroke="#111" strokeWidth="1" /> 
        <rect x="52" y="103" width="15" height="55" rx="7" fill="#fcd34d" stroke="#111" strokeWidth="1" />
        
        {/* Calves */}
        <rect x="35" y="155" width="12" height="45" rx="6" fill="#fcd34d" stroke="#111" strokeWidth="1" />
        <rect x="53" y="155" width="12" height="45" rx="6" fill="#f59e0b" stroke="#111" strokeWidth="1" />
        
        {/* Heatmap Dots */}
        <circle cx="25" cy="48" r="3.5" fill="white" stroke="#b91c1c" strokeWidth="2" />
        <circle cx="40" cy="48" r="3" fill="white" stroke="#b91c1c" strokeWidth="1.5" />
        <circle cx="60" cy="55" r="3" fill="white" stroke="#b91c1c" strokeWidth="1.5" />
        <circle cx="48" cy="72" r="3" fill="white" stroke="#b91c1c" strokeWidth="1.5" />
        <circle cx="40" cy="130" r="3" fill="white" stroke="#b91c1c" strokeWidth="1.5" />
      </svg>
      {/* Tooltip */}
      <Box position="absolute" top="15%" left="60%" bg="#0f172a" color="white" px="10px" py="6px" borderRadius="6px" fontSize="10px" boxShadow="lg" zIndex={2}>
        <Text fontWeight="600">Front Delt</Text>
        <Text color="#cbd5e1" fontSize="9px">Score: 2.7</Text>
      </Box>
    </Box>

    {/* Back Body */}
    <Box position="relative" w="45%" maxW="160px">
      <svg viewBox="0 0 100 240" style={{ width: '100%', height: '100%' }}>
        {/* Head */}
        <rect x="42" y="10" width="16" height="22" rx="8" fill="#fcd34d" stroke="#111" strokeWidth="1" />
        {/* Neck / Traps */}
        <path d="M42 30 l16 0 l8 10 h-32 z" fill="#f59e0b" stroke="#111" strokeWidth="1" />
        
        {/* Upper Back / Lats */}
        <path d="M30 40 h40 v30 l-10 25 h-20 l-10 -25 z" fill="#f59e0b" stroke="#111" strokeWidth="1" />
        
        {/* Glutes */}
        <rect x="36" y="93" width="14" height="20" rx="7" fill="#fcd34d" stroke="#111" strokeWidth="1" />
        <rect x="50" y="93" width="14" height="20" rx="7" fill="#fcd34d" stroke="#111" strokeWidth="1" />

        {/* Shoulders / Upper Arms */}
        <rect x="18" y="40" width="14" height="20" rx="7" fill="#fcd34d" stroke="#111" strokeWidth="1" />
        <rect x="68" y="40" width="14" height="20" rx="7" fill="#fcd34d" stroke="#111" strokeWidth="1" />
        <rect x="15" y="55" width="12" height="35" rx="6" fill="#fcd34d" stroke="#111" strokeWidth="1" />
        <rect x="73" y="55" width="12" height="35" rx="6" fill="#fcd34d" stroke="#111" strokeWidth="1" />
        
        {/* Lower Arms */}
        <rect x="13" y="85" width="10" height="35" rx="5" fill="#fcd34d" stroke="#111" strokeWidth="1" />
        <rect x="77" y="85" width="10" height="35" rx="5" fill="#fcd34d" stroke="#111" strokeWidth="1" />
        
        {/* Legs / Hamstrings */}
        <rect x="35" y="110" width="14" height="50" rx="7" fill="#f59e0b" stroke="#111" strokeWidth="1" /> 
        <rect x="51" y="110" width="14" height="50" rx="7" fill="#fcd34d" stroke="#111" strokeWidth="1" />
        
        {/* Calves */}
        <rect x="36" y="155" width="12" height="45" rx="6" fill="#fcd34d" stroke="#111" strokeWidth="1" />
        <rect x="52" y="155" width="12" height="45" rx="6" fill="#ef4444" stroke="#111" strokeWidth="1" />
        
        {/* Heatmap Dots */}
        <circle cx="50" cy="55" r="3" fill="white" stroke="#b91c1c" strokeWidth="1.5" />
        <circle cx="70" cy="65" r="3" fill="white" stroke="#b91c1c" strokeWidth="1.5" />
        <circle cx="43" cy="180" r="3.5" fill="white" stroke="#b91c1c" strokeWidth="2" />
        <circle cx="58" cy="180" r="3" fill="white" stroke="#b91c1c" strokeWidth="1.5" />
      </svg>
      {/* Tooltip */}
      <Box position="absolute" top="70%" right="40%" bg="#0f172a" color="white" px="10px" py="6px" borderRadius="6px" fontSize="10px" boxShadow="lg" zIndex={2}>
        <Text fontWeight="600">Calf</Text>
        <Text color="#cbd5e1" fontSize="9px">Score: 3.7</Text>
      </Box>
    </Box>
  </Flex>
);

const LineChartSvg = () => (
  <Box w="100%" h="200px" position="relative" mt="20px">
    <svg viewBox="0 0 400 150" width="100%" height="100%" preserveAspectRatio="none">
      {/* Vertical Grid lines */}
      <line x1="50" y1="0" x2="50" y2="150" stroke="#f1f5f9" strokeWidth="1" />
      <line x1="125" y1="0" x2="125" y2="150" stroke="#f1f5f9" strokeWidth="1" />
      <line x1="200" y1="0" x2="200" y2="150" stroke="#f1f5f9" strokeWidth="1" />
      <line x1="275" y1="0" x2="275" y2="150" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 4" />
      <line x1="350" y1="0" x2="350" y2="150" stroke="#f1f5f9" strokeWidth="1" />
      
      {/* Filled Area */}
      <path d="M0 130 L40 120 L100 115 L150 90 L200 100 L275 110 L350 90 L400 60 L400 150 L0 150 Z" fill="url(#grad)" opacity="0.6"/>
      {/* Line */}
      <path d="M0 130 L40 120 L100 115 L150 90 L200 100 L275 110 L350 90 L400 60" fill="none" stroke="#e11d48" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      
      {/* Highlight Point */}
      <circle cx="275" cy="110" r="5" fill="white" stroke="#e11d48" strokeWidth="3" />

      {/* Defs */}
      <defs>
        <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fecaca" stopOpacity="1" />
          <stop offset="100%" stopColor="#fecaca" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
    {/* Tooltip on Line Chart */}
    <Box position="absolute" top="80px" left="275px" transform="translateX(-50%)" bg="#0f172a" color="white" px="12px" py="8px" borderRadius="8px" fontSize="11px" boxShadow="xl">
      <Text fontWeight="600" color="#cbd5e1" fontSize="10px">Total Volume</Text>
      <Text fontWeight="700" fontSize="13px" mt="2px">2234.8kg</Text>
    </Box>

    {/* X-axis labels */}
    <Flex justify="space-between" mt="10px" px="10px" fontSize="10px" color="#94a3b8" fontWeight="600">
      <Text>06-04</Text>
      <Text>07-04</Text>
      <Text>08-04</Text>
      <Text>09-04</Text>
      <Text>10-04</Text>
      <Text>11-04</Text>
      <Text>12-04</Text>
    </Flex>
  </Box>
);

const GaugeSvg = ({ value, max }: { value: number, max: number }) => {
  const percentage = Math.min((value / max) * 100, 100);
  const strokeDasharray = `${(percentage / 100) * 125.6} 125.6`; 
  return (
    <Box position="relative" w="100%" h="110px" mt="20px">
      <svg viewBox="0 0 100 50" width="100%" height="100%" preserveAspectRatio="xMidYMax meet">
        {/* Background Arc */}
        <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#e2e8f0" strokeWidth="14" strokeLinecap="round" />
        {/* Progress Arc */}
        <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#e11d48" strokeWidth="14" strokeLinecap="round" strokeDasharray={strokeDasharray} />
      </svg>
      <Box position="absolute" bottom="0" left="0" w="100%" textAlign="center">
        <Text fontSize="26px" fontWeight="800" color="#0f172a" lineHeight="1">{value}kg</Text>
        <Text fontSize="12px" color="#64748b" mt="4px" fontWeight="500">Current Weight</Text>
      </Box>
    </Box>
  )
}

export default function DashboardContent() {
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchAnalytics();
  }, []);

  const fetchAnalytics = async () => {
    try {
      const response = await fetch("/api/analytics");
      if (!response.ok) throw new Error("Failed to fetch analytics");
      const data = await response.json();
      setAnalytics(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load dashboard data");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Flex justify="center" align="center" h="400px">
        <Spinner size="xl" color="#e11d48" />
      </Flex>
    );
  }

  const userGoal = analytics?.progressStats?.latestWeight || 60;

  return (
    <Box w="full" bg="transparent" pb="40px">
      <Flex direction="column" gap={{ base: "16px", md: "24px" }}>
        
        {/* Header */}
        <Flex justify="space-between" align="center" wrap="wrap" gap="16px" mb="8px">
          <Box>
            <Text fontSize={{ base: "24px", md: "28px" }} fontWeight="500" color="#1e293b" letterSpacing="-0.5px">
              Welcome, <Box as="span" fontWeight="700">Jamison!</Box>
            </Text>
            <Text fontSize="14px" color="#64748b" mt="2px">Here's your current fitness overview</Text>
          </Box>
          <Button bg="#d93043" color="white" borderRadius="full" px="24px" py="12px" h="44px" fontSize="14px" fontWeight="600" boxShadow="md" _hover={{ bg: "#b91c1c", transform: "translateY(-1px)" }} transition="all 0.2s">
            + Log Workout
          </Button>
        </Flex>

        {/* Top 4 Stats Row */}
        <Grid templateColumns={{ base: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" }} gap="16px">
          {[
            { label: "Max Set Reps", value: "15", suffix: "reps" },
            { label: "Max Workout Reps", value: "45", suffix: "reps" },
            { label: "Max Set Volume", value: "564", suffix: "kg" },
            { label: "Max Workout Volume", value: "4463", suffix: "kg" },
          ].map((stat, i) => (
            <Box key={i} bg="white" borderRadius="20px" p="20px" boxShadow="0 2px 10px rgba(0,0,0,0.03)">
              <Text fontSize="13px" color="#64748b" fontWeight="500">{stat.label}</Text>
              <Text fontSize="28px" fontWeight="800" color="#0f172a" mt="8px">
                {stat.value} <Box as="span" fontSize="14px" fontWeight="500" color="#94a3b8">{stat.suffix}</Box>
              </Text>
            </Box>
          ))}
        </Grid>

        {/* Main Sections */}
        <Grid templateColumns={{ base: "1fr", xl: "1.4fr 1fr" }} gap="24px">
          
          {/* Left Column */}
          <Stack gap="24px">
            <Grid templateColumns={{ base: "1fr", md: "1.2fr 1fr" }} gap="24px">
              {/* Today's Workout */}
              <Box bg="white" borderRadius="24px" overflow="hidden" position="relative" h={{ base: "220px", md: "100%" }} display="flex" flexDirection="column" justifyContent="flex-end" color="white" boxShadow="0 4px 20px rgba(0,0,0,0.08)">
                <Box position="absolute" inset="0" backgroundImage="url('https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1000&auto=format&fit=crop')" backgroundSize="cover" backgroundPosition="center" />
                <Box position="absolute" inset="0" bg="linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.2) 60%, rgba(0,0,0,0.4) 100%)" />
                <Box position="absolute" top="20px" left="20px" fontSize="13px" fontWeight="600" zIndex="1" letterSpacing="0.5px">Today's Workout</Box>
                <Box position="relative" zIndex="1" p="24px">
                  <Text fontSize="24px" fontWeight="800" letterSpacing="-0.5px">Chest Workout</Text>
                  <Text fontSize="13px" color="#cbd5e1" mt="6px" fontWeight="600" display="inline-flex" alignItems="center" gap="6px" cursor="pointer" _hover={{ color: "white" }}>
                    See Routine <Box as="span" fontSize="16px">→</Box>
                  </Text>
                </Box>
              </Box>

              {/* Weight Goal */}
              <Box bg="white" borderRadius="24px" p="24px" boxShadow="0 2px 10px rgba(0,0,0,0.03)">
                <Flex justify="space-between" align="center">
                  <Text fontSize="15px" fontWeight="600" color="#475569">Weight Gain Goal</Text>
                  <Flex align="center" gap="4px" color="#e11d48" fontSize="14px" fontWeight="700">
                    <Box as="span" fontSize="16px">🎯</Box> 70kg
                  </Flex>
                </Flex>
                <GaugeSvg value={userGoal} max={70} />
              </Box>
            </Grid>

            {/* Volume Graph */}
            <Box bg="white" borderRadius="24px" p="24px" pb="16px" boxShadow="0 2px 10px rgba(0,0,0,0.03)">
              <Flex justify="space-between" align="flex-start">
                <Box>
                  <Text fontSize="14px" color="#64748b" fontWeight="500">Volume per Workout (kg)</Text>
                  <Text fontSize="32px" fontWeight="800" color="#0f172a" mt="4px" letterSpacing="-1px">3542.0kg</Text>
                  <Flex align="center" gap="6px" mt="4px">
                    <Flex w="18px" h="18px" bg="#ecfdf5" borderRadius="full" align="center" justify="center" color="#10b981" fontSize="10px" fontWeight="bold">↑</Flex>
                    <Text fontSize="13px" color="#10b981" fontWeight="600">124.2kg <Box as="span" color="#94a3b8" fontWeight="500">since last week</Box></Text>
                  </Flex>
                </Box>
                <Box px="14px" py="8px" borderRadius="10px" border="1px solid #e2e8f0" fontSize="13px" color="#475569" fontWeight="600" bg="#f8fafc" cursor="pointer" _hover={{ bg: "#f1f5f9" }}>
                  This Week <Box as="span" ml="4px" fontSize="10px">▼</Box>
                </Box>
              </Flex>
              <LineChartSvg />
            </Box>
          </Stack>

          {/* Right Column - Anatomy */}
          <Box bg="white" borderRadius="24px" p="28px" boxShadow="0 2px 10px rgba(0,0,0,0.03)">
            <Text fontSize="16px" fontWeight="600" color="#475569" mb="24px">Muscle Heatmap Progress</Text>
            <AnatomySvg />
          </Box>

        </Grid>

        {/* Bottom Details */}
        <Grid templateColumns={{ base: "repeat(2, 1fr)", md: "repeat(3, 1fr)", lg: "repeat(6, 1fr)" }} gap="16px">
          {[
            { label: "Chest", val: "12", dir: "down" },
            { label: "Back", val: "18", dir: "up" },
            { label: "Legs", val: "18", dir: "up" },
            { label: "Core", val: "6", dir: "up" },
            { label: "Shoulders", val: "9", dir: "down" },
            { label: "Arms", val: "12", dir: "up" },
          ].map((item, i) => (
            <Box key={i} bg="white" borderRadius="16px" p="16px" boxShadow="0 2px 10px rgba(0,0,0,0.03)">
              <Text fontSize="13px" color="#64748b" fontWeight="500">{item.label}</Text>
              <Flex align="center" gap="8px" mt="12px">
                <Flex w="24px" h="24px" bg={item.dir === "up" ? "#ecfdf5" : "#fef2f2"} borderRadius="full" align="center" justify="center" color={item.dir === "up" ? "#10b981" : "#e11d48"} fontSize="14px" fontWeight="bold">
                  {item.dir === "up" ? "↑" : "↓"}
                </Flex>
                <Text fontSize="22px" fontWeight="800" color="#0f172a">{item.val} <Box as="span" fontSize="13px" color="#94a3b8" fontWeight="600">sets</Box></Text>
              </Flex>
            </Box>
          ))}
        </Grid>
      </Flex>
    </Box>
  );
}