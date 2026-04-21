"use client";

import {
  Box,
  Flex,
  Grid,
  HStack,
  Input,
  Stack,
  Text,
} from "@chakra-ui/react";
import NextLink from "next/link";
import type { ReactNode } from "react";
import { BrandLogo } from "@/components/brand-logo";

type DashboardShellProps = {
  active: string;
  children: ReactNode;
};

const navItems = [
  { label: "Overview", href: "/dashboard", key: "overview" },
  { label: "Workout", href: "/dashboard/workout/filter", key: "workout" },
  { label: "Nutrition", href: "/dashboard/nutrition", key: "nutrition" },
  { label: "Diet Plan", href: "/dashboard/diet-plan", key: "diet" },
  { label: "Goals", href: "/dashboard/goals", key: "goals" },
  { label: "My Schedule", href: "/dashboard/my-schedule", key: "schedule" },
  { label: "Progress", href: "/dashboard/progress", key: "progress" },
  { label: "Notifications", href: "/dashboard/notifications", key: "notifications" },
  { label: "Reports", href: "/dashboard/reports", key: "reports" },
  { label: "Settings", href: "/dashboard/settings", key: "settings" },
  { label: "Support", href: "/dashboard/support", key: "support" },
  { label: "Profile", href: "/dashboard/profile", key: "profile" },
  { label: "Authentication", href: "#", key: "authentication" },
  { label: "Step", href: "#", key: "step" },
  { label: "Form", href: "#", key: "form" },
  { label: "Advance Elements", href: "#", key: "advance" },
  { label: "Bootstrap", href: "#", key: "bootstrap" },
  { label: "Icons", href: "#", key: "icons" },
];

const workoutItems = [
  { label: "Workout Filter", href: "/dashboard/workout/filter", key: "workout-filter" },
  { label: "Workout Top Filter", href: "/dashboard/workout/top-filter", key: "workout-top-filter" },
  { label: "Body Workout", href: "/dashboard/workout/body", key: "body-workout" },
  { label: "Create Workout", href: "/dashboard/workout/create", key: "create-workout" },
  { label: "Workout Summary", href: "/dashboard/workout/summary", key: "workout-summary" },
];

const dietItems = [
  { label: "Diet Menu", href: "/dashboard/diet-plan", key: "diet-menu" },
  { label: "Diet Detail", href: "/dashboard/diet-plan/detail", key: "diet-detail" },
];

const nutritionItems = [
  { label: "Log Meal", href: "/dashboard/nutrition", key: "log-meal" },
  { label: "Nutrition History", href: "/dashboard/nutrition/history", key: "nutrition-history" },
];

function PremiumCard() {
  return (
    <Box rounded="22px" bg="linear-gradient(180deg, #fff5f3 0%, #ffe1db 100%)" p="18px">
      <HStack align="start" gap="12px">
        <Flex w="42px" h="42px" rounded="full" bg="#fca5a5" align="center" justify="center" color="white" fontSize="16px" fontWeight="800">
          P
        </Flex>
        <Stack gap="1">
          <Text color="#111827" fontWeight="700" fontSize="13px">
            Premium Membership
          </Text>
          <Text color="#9a6a63" fontSize="11px" lineHeight="1.5">
            Monitor progress, set goals, and achieve results faster.
          </Text>
        </Stack>
      </HStack>
      <Box mt="4" rounded="10px" bg="#ef4444" color="white" textAlign="center" py="10px" fontSize="12px" fontWeight="700">
        Upgrade
      </Box>
    </Box>
  );
}

function SidebarNav({ active }: { active: string }) {
  return (
    <Stack gap="2" mb="8">
      {navItems.map((item) => {
        const isActive =
          item.key === active ||
          (item.key === "workout" && active.startsWith("workout")) ||
          (item.key === "diet" && active.startsWith("diet")) ||
          (item.key === "nutrition" && active.startsWith("nutrition"));
        const subItems = item.key === "workout" ? workoutItems : item.key === "diet" ? dietItems : item.key === "nutrition" ? nutritionItems : [];

        return (
          <Box key={item.key}>
            {item.href === "#" ? (
              <Flex
                align="center"
                justify="space-between"
                rounded="10px"
                px="12px"
                py="10px"
                bg={isActive ? "#ef4444" : "transparent"}
                color={isActive ? "white" : "#6b7280"}
                fontSize="12px"
                fontWeight={isActive ? "700" : "500"}
              >
                <Text>{item.label}</Text>
                {subItems.length ? <Text>{">"}</Text> : null}
              </Flex>
            ) : (
              <NextLink href={item.href}>
                <Flex
                  align="center"
                  justify="space-between"
                  rounded="10px"
                  px="12px"
                  py="10px"
                  bg={isActive ? "#ef4444" : "transparent"}
                  color={isActive ? "white" : "#6b7280"}
                  fontSize="12px"
                  fontWeight={isActive ? "700" : "500"}
                >
                  <Text>{item.label}</Text>
                  {subItems.length ? <Text>{">"}</Text> : null}
                </Flex>
              </NextLink>
            )}

            {isActive && subItems.length ? (
              <Stack gap="1" pl="16px" pt="8px">
                {subItems.map((subItem) => (
                  <NextLink key={subItem.key} href={subItem.href}>
                    <Flex
                      align="center"
                      rounded="8px"
                      px="12px"
                      py="8px"
                      color={active === subItem.key ? "#ef4444" : "#6b7280"}
                      fontSize="11px"
                      fontWeight={active === subItem.key ? "700" : "500"}
                      bg={active === subItem.key ? "#fff1f2" : "transparent"}
                    >
                      {subItem.label}
                    </Flex>
                  </NextLink>
                ))}
              </Stack>
            ) : null}
          </Box>
        );
      })}
    </Stack>
  );
}

export function DashboardShell({ active, children }: DashboardShellProps) {
  return (
    <Box minH="100vh" bg="#f6f7fb" px={{ base: "12px", md: "16px", xl: "18px" }} py={{ base: "12px", md: "16px", xl: "18px" }}>
      <Grid templateColumns={{ base: "1fr", xl: "240px minmax(0,1fr)" }} gap="16px" maxW="1440px" mx="auto">
        <Box bg="white" rounded="24px" boxShadow="0 12px 40px rgba(15, 23, 42, 0.06)" p="14px" display={{ base: "none", xl: "block" }}>
          <Box mb="5">
            <BrandLogo width={128} height={42} />
          </Box>
          <SidebarNav active={active} />
          <PremiumCard />
        </Box>

        <Box>
          <Flex
            bg="white"
            rounded="24px"
            boxShadow="0 12px 40px rgba(15, 23, 42, 0.06)"
            px={{ base: "14px", md: "20px" }}
            py="14px"
            align="center"
            justify="space-between"
            gap="12px"
            mb="16px"
            wrap="wrap"
          >
            <HStack gap="10px" flex="1" minW={{ base: "100%", md: "320px" }}>
              <Input placeholder="Search Here" h="38px" bg="#f8fafc" borderColor="#e5e7eb" fontSize="12px" _placeholder={{ color: "#9ca3af" }} />
            </HStack>
            <HStack gap="10px">
              {["◔", "🔔", "⚙"].map((icon) => (
                <Flex key={icon} w="34px" h="34px" rounded="full" bg="#f8fafc" align="center" justify="center" fontSize="13px">
                  {icon}
                </Flex>
              ))}
              <Flex w="34px" h="34px" rounded="12px" bg="#fb923c" align="center" justify="center" color="white" fontSize="14px" fontWeight="800">
                U
              </Flex>
            </HStack>
          </Flex>

          <Box display={{ base: "block", xl: "none" }} mb="16px">
            <Box bg="white" rounded="24px" boxShadow="0 12px 40px rgba(15, 23, 42, 0.06)" p="14px">
              <HStack overflowX="auto" pb="2" gap="10px">
                {["Overview", "Workout", "Diet Plan", "Goals", "Schedule", "Progress"].map((item) => {
                  const selected =
                    (item === "Overview" && active === "overview") ||
                    (item === "Workout" && active.startsWith("workout")) ||
                    (item === "Diet Plan" && active.startsWith("diet"));
                  return (
                    <Box
                      key={item}
                      px="14px"
                      py="9px"
                      whiteSpace="nowrap"
                      rounded="10px"
                      bg={selected ? "#ef4444" : "#f8fafc"}
                      color={selected ? "white" : "#6b7280"}
                      fontSize="12px"
                      fontWeight="700"
                    >
                      {item}
                    </Box>
                  );
                })}
              </HStack>
            </Box>
          </Box>

          {children}
        </Box>
      </Grid>
    </Box>
  );
}
