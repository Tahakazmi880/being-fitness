import { Box, Grid, Heading, Stack, Text } from "@chakra-ui/react";

const features = [
  {
    title: "Goal Setting",
    description:
      "Set personalized fitness goals and track your progress with intelligent insights and recommendations.",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" />
      </svg>
    ),
    iconColor: "#2563eb",
    iconBg: "#dbeafe",
  },
  {
    title: "Workout Plans",
    description:
      "Access customized workout plans tailored to your fitness level and goals. Track every rep and set.",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3v4M16 3v4M4 10h16" />
      </svg>
    ),
    iconColor: "#16a34a",
    iconBg: "#dcfce7",
  },
  {
    title: "Progress Analytics",
    description:
      "Visualize your progress with detailed charts and statistics. See how far you've come.",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M4 16l6-6 4 4 6-7" />
        <path d="M14 7h6v6" />
      </svg>
    ),
    iconColor: "#9333ea",
    iconBg: "#f3e8ff",
  },
  {
    title: "Community",
    description:
      "Connect with like-minded fitness enthusiasts. Share achievements and stay motivated together.",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M16 19v-1a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v1" />
        <circle cx="10" cy="8" r="3" />
        <path d="M20 19v-1a4 4 0 0 0-3-3.87" />
        <path d="M15 5.13a3 3 0 0 1 0 5.74" />
      </svg>
    ),
    iconColor: "#f97316",
    iconBg: "#ffedd5",
  },
  {
    title: "Achievements",
    description:
      "Earn badges and rewards as you hit milestones. Celebrate every victory on your fitness journey.",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <circle cx="12" cy="8" r="5" />
        <path d="M8.5 13.5L7 21l5-3 5 3-1.5-7.5" />
      </svg>
    ),
    iconColor: "#ef4444",
    iconBg: "#fee2e2",
  },
  {
    title: "Activity Tracking",
    description:
      "Monitor all your activities from cardio to strength training. Sync with your favorite devices.",
    icon: (
      <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9">
        <path d="M3 12h4l2.5-6 5 12 2.5-6H21" />
      </svg>
    ),
    iconColor: "#0f766e",
    iconBg: "#ccfbf1",
  },
];

export function FeaturesSection() {
  return (
    <Box bg="#f8fafc" px={{ base: "16px", md: "24px", lg: "32px" }} py={{ base: "56px", md: "72px" }}>
      <Box mx="auto" maxW="1240px">
        <Stack gap="4" textAlign="center" mb={{ base: "10", md: "14" }}>
          <Heading
            as="h2"
            color="#0f172a"
            fontSize={{ base: "2rem", md: "2.8rem" }}
            lineHeight="1.05"
            letterSpacing="-0.03em"
            fontFamily="body"
            fontWeight="800"
          >
            Everything You Need to Succeed
          </Heading>
          <Text
            color="#475569"
            fontSize={{ base: "1rem", md: "1.1rem" }}
            maxW="720px"
            mx="auto"
            lineHeight="1.7"
          >
            Powerful features designed to help you reach your fitness goals faster
          </Text>
        </Stack>

        <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", xl: "repeat(3, 1fr)" }} gap={{ base: "6", md: "8" }}>
          {features.map((feature) => (
            <Box
              key={feature.title}
              rounded="28px"
              bg="white"
              border="1px solid #e5e7eb"
              boxShadow="0 8px 24px rgba(15, 23, 42, 0.06)"
              px={{ base: "24px", md: "30px" }}
              py={{ base: "24px", md: "32px" }}
              minH={{ base: "auto", md: "262px" }}
            >
              <Box
                w="56px"
                h="56px"
                rounded="18px"
                display="inline-flex"
                alignItems="center"
                justifyContent="center"
                color={feature.iconColor}
                bg={feature.iconBg}
                mb="7"
              >
                {feature.icon}
              </Box>

              <Text color="#0f172a" fontSize={{ base: "1.55rem", md: "1.75rem" }} lineHeight="1.15" fontWeight="800" mb="4">
                {feature.title}
              </Text>
              <Text color="#334155" fontSize={{ base: "1rem", md: "1.02rem" }} lineHeight="1.8">
                {feature.description}
              </Text>
            </Box>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}
