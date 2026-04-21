import { Box, Button, Flex, Grid, HStack, Input, Stack, Text } from "@chakra-ui/react";
import NextLink from "next/link";
import { BrandLogo } from "@/components/brand-logo";

function HeightVisual() {
  return (
    <Flex
      minH={{ base: "360px", sm: "460px", lg: "auto" }}
      align="end"
      justify="center"
      bg="#efb3b7"
      position="relative"
      overflow="hidden"
    >
      <Box position="absolute" inset="0" bg="radial-gradient(circle at 50% 18%, rgba(255,255,255,0.18), transparent 24%)" />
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
        <Box position="absolute" bottom="0" left="50%" transform="translateX(-50%)" w={{ base: "210px", sm: "250px" }} h={{ base: "220px", sm: "260px" }} borderRadius="120px 120px 20px 20px" bg="linear-gradient(180deg, #1f1f23, #0f1012)" />
        <Box position="absolute" top={{ base: "36px", sm: "44px" }} left="50%" transform="translateX(-50%)" w={{ base: "112px", sm: "128px" }} h={{ base: "112px", sm: "128px" }} borderRadius="full" bg="linear-gradient(180deg, #f1c2aa, #dd9d82)" zIndex="2" />
        <Box position="absolute" top={{ base: "18px", sm: "22px" }} left="50%" transform="translateX(-50%)" w={{ base: "156px", sm: "176px" }} h={{ base: "132px", sm: "154px" }} borderRadius="88px 78px 62px 62px" bg="linear-gradient(180deg, #36231d, #171012)" />
        <Box position="absolute" top={{ base: "140px", sm: "165px" }} left="50%" transform="translateX(-50%)" w={{ base: "162px", sm: "188px" }} h={{ base: "94px", sm: "110px" }} borderRadius="28px 28px 16px 16px" bg="#111216" zIndex="1" />
        <Box position="absolute" left={{ base: "18px", sm: "28px" }} top={{ base: "158px", sm: "188px" }} w={{ base: "112px", sm: "132px" }} h={{ base: "28px", sm: "32px" }} transform="rotate(-66deg)" transformOrigin="right center" borderRadius="999px" bg="#f1c2aa" zIndex="3" />
        <Box position="absolute" left={{ base: "-2px", sm: "2px" }} top={{ base: "148px", sm: "176px" }} w={{ base: "66px", sm: "74px" }} h={{ base: "66px", sm: "74px" }} borderRadius="18px" bg="linear-gradient(180deg, #26292f, #0e1115)" zIndex="4" boxShadow="0 10px 18px rgba(0,0,0,0.18)" />
        <Box position="absolute" right={{ base: "10px", sm: "16px" }} top={{ base: "116px", sm: "140px" }} w={{ base: "112px", sm: "128px" }} h={{ base: "28px", sm: "32px" }} transform="rotate(82deg)" transformOrigin="left center" borderRadius="999px" bg="#f1c2aa" zIndex="3" />
        <Box position="absolute" right={{ base: "18px", sm: "26px" }} top={{ base: "96px", sm: "118px" }} w={{ base: "34px", sm: "38px" }} h={{ base: "34px", sm: "38px" }} borderRadius="full" bg="#f1c2aa" zIndex="4" />
      </Box>
    </Flex>
  );
}

export default function HeightStepPage() {
  return (
    <Box minH="100vh" bg="#f3f4f6" px={{ base: "12px", sm: "20px", lg: "28px" }} py={{ base: "12px", sm: "20px", lg: "28px" }}>
      <Grid mx="auto" maxW="1180px" minH={{ base: "auto", lg: "calc(100vh - 56px)" }} templateColumns={{ base: "1fr", lg: "1.1fr 0.92fr" }} overflow="hidden" borderRadius={{ base: "28px", lg: "10px" }} bg="white" boxShadow="0 24px 60px rgba(15, 23, 42, 0.12)">
        <HeightVisual />
        <Flex align="center" justify="center" px={{ base: "20px", sm: "32px", md: "42px", lg: "38px" }} py={{ base: "26px", sm: "32px", lg: "24px" }}>
          <Box w="full" maxW="420px">
            <Flex justify="space-between" align="center" mb="10">
              <BrandLogo width={150} height={52} />
              <Text color="#a0a5af" fontSize="13px" fontWeight="500">Skip</Text>
            </Flex>
            <Stack gap="2" mb="8">
              <Text color="#b0b4bd" fontSize="12px" fontWeight="500">Step 4 of 6</Text>
              <Text color="#202124" fontSize={{ base: "30px", sm: "34px" }} lineHeight="1" fontWeight="600" letterSpacing="-0.02em">How tall are you?</Text>
            </Stack>

            <HStack mb="5" gap="3" maxW="220px" rounded="10px" bg="#f8fafc" p="4px">
              <Flex flex="1" h="38px" align="center" justify="center" rounded="8px" bg="white" boxShadow="0 1px 2px rgba(15,23,42,0.06)">
                <Text color="#202124" fontSize="12px" fontWeight="600">Feet</Text>
              </Flex>
              <Flex flex="1" h="38px" align="center" justify="center" rounded="8px">
                <Text color="#6b7280" fontSize="12px" fontWeight="500">Centimeter</Text>
              </Flex>
            </HStack>

            <HStack gap="3" maxW="200px" mb="8">
              <Input
                placeholder=""
                h="42px"
                borderRadius="6px"
                borderColor="#e5e7eb"
                bg="white"
                color="#202124"
                fontSize="12px"
                _focusVisible={{
                  borderColor: "danger.400",
                  boxShadow: "0 0 0 2px rgba(239, 68, 68, 0.1)",
                }}
              />
              <Text color="#6b7280" fontSize="13px" fontWeight="500">feet</Text>
            </HStack>

            <NextLink href="/onboarding/training-level">
              <Button w="full" h="50px" borderRadius="6px" bg="danger.400" color="white" fontSize="15px" fontWeight="500" _hover={{ bg: "#e33636" }}>
                Continue
              </Button>
            </NextLink>
          </Box>
        </Flex>
      </Grid>
    </Box>
  );
}
