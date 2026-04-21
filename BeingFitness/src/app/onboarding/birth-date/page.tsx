import { Box, Button, Flex, Grid, Input, Stack, Text } from "@chakra-ui/react";
import NextLink from "next/link";
import { BrandLogo } from "@/components/brand-logo";

const calendarDays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const calendarDates = [
  ["", "", "", "", "", "", "1"],
  ["2", "3", "4", "5", "6", "7", "8"],
  ["9", "10", "11", "12", "13", "14", "15"],
  ["16", "17", "18", "19", "20", "21", "22"],
  ["23", "24", "25", "26", "27", "28", "29"],
  ["30", "", "", "", "", "", ""],
];

function BirthDateVisual() {
  return (
    <Flex
      minH={{ base: "360px", sm: "460px", lg: "auto" }}
      align="end"
      justify="center"
      bg="#efb3b7"
      position="relative"
      overflow="hidden"
    >
      <Box
        position="absolute"
        inset="0"
        bg="radial-gradient(circle at 50% 18%, rgba(255,255,255,0.18), transparent 24%)"
      />
      <Text
        position="absolute"
        top="20px"
        left="24px"
        fontSize="11px"
        fontWeight="700"
        letterSpacing="0.22em"
        textTransform="uppercase"
        color="rgba(17,24,39,0.45)"
      >
        Image Area
      </Text>
      <Box position="relative" w={{ base: "250px", sm: "320px", lg: "380px" }} h={{ base: "320px", sm: "420px", lg: "100%" }}>
        <Box
          position="absolute"
          bottom="0"
          left="50%"
          transform="translateX(-50%)"
          w={{ base: "210px", sm: "250px" }}
          h={{ base: "220px", sm: "260px" }}
          borderRadius="120px 120px 20px 20px"
          bg="linear-gradient(180deg, #1f1f23, #0f1012)"
        />
        <Box
          position="absolute"
          top={{ base: "36px", sm: "44px" }}
          left="50%"
          transform="translateX(-50%)"
          w={{ base: "112px", sm: "128px" }}
          h={{ base: "112px", sm: "128px" }}
          borderRadius="full"
          bg="linear-gradient(180deg, #f1c2aa, #dd9d82)"
          zIndex="2"
        />
        <Box
          position="absolute"
          top={{ base: "18px", sm: "22px" }}
          left="44%"
          transform="translateX(-50%)"
          w={{ base: "156px", sm: "176px" }}
          h={{ base: "130px", sm: "154px" }}
          borderRadius="90px 76px 60px 66px"
          bg="linear-gradient(180deg, #36231d, #171012)"
        />
        <Box
          position="absolute"
          top={{ base: "140px", sm: "165px" }}
          left="50%"
          transform="translateX(-50%)"
          w={{ base: "162px", sm: "188px" }}
          h={{ base: "94px", sm: "110px" }}
          borderRadius="28px 28px 16px 16px"
          bg="#111216"
          zIndex="1"
        />
        <Box
          position="absolute"
          left={{ base: "36px", sm: "48px" }}
          top={{ base: "150px", sm: "176px" }}
          w={{ base: "130px", sm: "150px" }}
          h={{ base: "28px", sm: "32px" }}
          transform="rotate(-36deg)"
          transformOrigin="right center"
          borderRadius="999px"
          bg="#f1c2aa"
          zIndex="3"
        />
        <Box
          position="absolute"
          right={{ base: "28px", sm: "34px" }}
          top={{ base: "148px", sm: "176px" }}
          w={{ base: "126px", sm: "146px" }}
          h={{ base: "28px", sm: "32px" }}
          transform="rotate(72deg)"
          transformOrigin="left center"
          borderRadius="999px"
          bg="#f1c2aa"
          zIndex="3"
        />
        <Box
          position="absolute"
          right={{ base: "8px", sm: "10px" }}
          top={{ base: "154px", sm: "182px" }}
          w={{ base: "66px", sm: "76px" }}
          h={{ base: "66px", sm: "76px" }}
          borderRadius="18px"
          bg="linear-gradient(180deg, #26292f, #0e1115)"
          zIndex="4"
          boxShadow="0 10px 18px rgba(0,0,0,0.18)"
        />
      </Box>
    </Flex>
  );
}

export default function BirthDateStepPage() {
  return (
    <Box minH="100vh" bg="#f3f4f6" px={{ base: "12px", sm: "20px", lg: "28px" }} py={{ base: "12px", sm: "20px", lg: "28px" }}>
      <Grid
        mx="auto"
        maxW="1180px"
        minH={{ base: "auto", lg: "calc(100vh - 56px)" }}
        templateColumns={{ base: "1fr", lg: "1.1fr 0.92fr" }}
        overflow="hidden"
        borderRadius={{ base: "28px", lg: "10px" }}
        bg="white"
        boxShadow="0 24px 60px rgba(15, 23, 42, 0.12)"
      >
        <BirthDateVisual />

        <Flex align="center" justify="center" px={{ base: "20px", sm: "32px", md: "42px", lg: "38px" }} py={{ base: "26px", sm: "32px", lg: "24px" }}>
          <Box w="full" maxW="420px">
            <Flex justify="space-between" align="center" mb="10">
              <BrandLogo width={150} height={52} />
              <Text color="#a0a5af" fontSize="13px" fontWeight="500">
                Skip
              </Text>
            </Flex>

            <Stack gap="2" mb="8">
              <Text color="#b0b4bd" fontSize="12px" fontWeight="500">
                Step 3 of 6
              </Text>
              <Text color="#202124" fontSize={{ base: "30px", sm: "34px" }} lineHeight="1" fontWeight="600" letterSpacing="-0.02em">
                Select birth date
              </Text>
            </Stack>

            <Stack gap="5">
              <Box maxW="200px">
                <Input
                  value="November 2025"
                  readOnly
                  h="42px"
                  borderRadius="6px"
                  borderColor="#e5e7eb"
                  bg="white"
                  color="#202124"
                  fontSize="12px"
                  textAlign="center"
                  _focusVisible={{
                    borderColor: "danger.400",
                    boxShadow: "0 0 0 2px rgba(239, 68, 68, 0.1)",
                  }}
                />
              </Box>

              <Box
                maxW="300px"
                rounded="10px"
                border="1px solid #eceef2"
                boxShadow="0 14px 26px rgba(15, 23, 42, 0.08)"
                overflow="hidden"
                bg="white"
              >
                <Flex align="center" justify="space-between" bg="#ef4444" px="10px" py="8px">
                  <Flex
                    h="22px"
                    w="22px"
                    align="center"
                    justify="center"
                    rounded="4px"
                    bg="white"
                    color="#ef4444"
                    fontSize="12px"
                    fontWeight="700"
                  >
                    ‹
                  </Flex>
                  <Text color="white" fontSize="11px" fontWeight="600" letterSpacing="0.02em">
                    November 2025
                  </Text>
                  <Flex
                    h="22px"
                    w="22px"
                    align="center"
                    justify="center"
                    rounded="4px"
                    bg="white"
                    color="#ef4444"
                    fontSize="12px"
                    fontWeight="700"
                  >
                    ›
                  </Flex>
                </Flex>

                <Box px="8px" py="10px">
                  <Grid templateColumns="repeat(7, 1fr)" gap="6px" mb="8px">
                    {calendarDays.map((day) => (
                      <Flex key={day} align="center" justify="center" h="18px">
                        <Text color="#6b7280" fontSize="10px" fontWeight="600">
                          {day}
                        </Text>
                      </Flex>
                    ))}
                  </Grid>

                  <Stack gap="6px">
                    {calendarDates.map((week, weekIndex) => (
                      <Grid key={`week-${weekIndex}`} templateColumns="repeat(7, 1fr)" gap="6px">
                        {week.map((date) => {
                          const isSelected = date === "11";
                          return (
                            <Flex
                              key={`${weekIndex}-${date || "empty"}`}
                              align="center"
                              justify="center"
                              h="22px"
                              rounded="4px"
                              bg={isSelected ? "#fee2e2" : "transparent"}
                              border={isSelected ? "1px solid #fca5a5" : "1px solid transparent"}
                            >
                              <Text color={date ? "#374151" : "transparent"} fontSize="10px" fontWeight="500">
                                {date || "0"}
                              </Text>
                            </Flex>
                          );
                        })}
                      </Grid>
                    ))}
                  </Stack>
                </Box>
              </Box>
            </Stack>

            <NextLink href="/onboarding/height">
              <Button
                mt="8"
                w="full"
                h="50px"
                borderRadius="6px"
                bg="danger.400"
                color="white"
                fontSize="15px"
                fontWeight="500"
                _hover={{ bg: "#e33636" }}
              >
                Continue
              </Button>
            </NextLink>
          </Box>
        </Flex>
      </Grid>
    </Box>
  );
}
