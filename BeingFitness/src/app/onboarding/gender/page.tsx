import {
  Box,
  Button,
  Flex,
  Grid,
  HStack,
  Stack,
  Text,
} from "@chakra-ui/react";
import NextLink from "next/link";
import { BrandLogo } from "@/components/brand-logo";

const genderOptions = [
  { label: "Women", emoji: "👩" },
  { label: "Man", emoji: "👨" },
  { label: "Gender Neutral", emoji: "🧑" },
];

export default function GenderStepPage() {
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
              top={{ base: "20px", sm: "26px" }}
              left="50%"
              transform="translateX(-50%)"
              w={{ base: "138px", sm: "162px" }}
              h={{ base: "126px", sm: "150px" }}
              borderRadius="76px 76px 58px 58px"
              bg="linear-gradient(180deg, #3a251f, #191113)"
            />
            <Box
              position="absolute"
              top={{ base: "140px", sm: "165px" }}
              left="50%"
              transform="translateX(-50%)"
              w={{ base: "160px", sm: "184px" }}
              h={{ base: "92px", sm: "106px" }}
              borderRadius="28px 28px 16px 16px"
              bg="#111216"
              zIndex="1"
            />
            <Box
              position="absolute"
              left={{ base: "22px", sm: "30px" }}
              top={{ base: "148px", sm: "180px" }}
              w={{ base: "118px", sm: "138px" }}
              h={{ base: "28px", sm: "32px" }}
              transform="rotate(-68deg)"
              transformOrigin="right center"
              borderRadius="999px"
              bg="#f1c2aa"
              zIndex="3"
            />
            <Box
              position="absolute"
              left={{ base: "-4px", sm: "0px" }}
              top={{ base: "132px", sm: "162px" }}
              w={{ base: "68px", sm: "76px" }}
              h={{ base: "68px", sm: "76px" }}
              borderRadius="18px"
              bg="linear-gradient(180deg, #26292f, #0e1115)"
              zIndex="4"
              boxShadow="0 10px 18px rgba(0,0,0,0.18)"
            />
            <Box
              position="absolute"
              right={{ base: "18px", sm: "34px" }}
              top={{ base: "166px", sm: "196px" }}
              w={{ base: "130px", sm: "154px" }}
              h={{ base: "28px", sm: "32px" }}
              transform="rotate(-22deg)"
              transformOrigin="left center"
              borderRadius="999px"
              bg="#f1c2aa"
              zIndex="3"
            />
            <Box
              position="absolute"
              right={{ base: "0px", sm: "4px" }}
              top={{ base: "144px", sm: "170px" }}
              w={{ base: "34px", sm: "38px" }}
              h={{ base: "34px", sm: "38px" }}
              borderRadius="full"
              bg="#f1c2aa"
              zIndex="4"
            />
          </Box>
        </Flex>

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
                Step 1 of 6
              </Text>
              <Text color="#202124" fontSize={{ base: "30px", sm: "34px" }} lineHeight="1" fontWeight="600" letterSpacing="-0.02em">
                Choose gender
              </Text>
            </Stack>

            <Stack gap="3">
              {genderOptions.map((option, index) => (
                <HStack
                  key={option.label}
                  justify="space-between"
                  rounded="10px"
                  border="1px solid"
                  borderColor={index === 1 ? "#ef4444" : "#e5e7eb"}
                  bg={index === 1 ? "#fff7f7" : "white"}
                  px="16px"
                  py="15px"
                  transition="all 0.18s ease"
                  _hover={{ borderColor: "#f0b0b4", bg: "#fff8f8" }}
                  cursor="pointer"
                >
                  <HStack gap="12px">
                    <Flex
                      h="34px"
                      w="34px"
                      align="center"
                      justify="center"
                      borderRadius="10px"
                      bg={index === 1 ? "#fee2e2" : "#f8fafc"}
                      fontSize="20px"
                    >
                      {option.emoji}
                    </Flex>
                    <Text color="#202124" fontSize="18px" fontWeight="500">
                      {option.label}
                    </Text>
                  </HStack>
                </HStack>
              ))}
            </Stack>

            <NextLink href="/onboarding/goals">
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
