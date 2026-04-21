import { Box, Button, Flex, Text } from "@chakra-ui/react";
import NextLink from "next/link";

export default function PlanProgressPage() {
  return (
    <Box
      minH="100vh"
      bg="#f3f4f6"
      px={{ base: "16px", sm: "24px" }}
      py={{ base: "24px", sm: "32px" }}
      display="flex"
      alignItems="center"
      justifyContent="center"
    >
      <Box
        w="full"
        maxW="420px"
        rounded={{ base: "28px", md: "20px" }}
        bg="white"
        px={{ base: "26px", sm: "34px" }}
        py={{ base: "30px", sm: "36px" }}
        boxShadow="0 24px 60px rgba(15, 23, 42, 0.12)"
        textAlign="center"
      >
        <Text color="#202124" fontSize={{ base: "28px", sm: "32px" }} lineHeight="1.1" fontWeight="600" letterSpacing="-0.02em">
          We create your training plan
        </Text>

        <Flex justify="center" mt="8" mb="8">
          <Box position="relative" w="154px" h="154px">
            <Box
              position="absolute"
              inset="0"
              borderRadius="full"
              bg="conic-gradient(#ef4444 0 270deg, #fecaca 270deg 360deg)"
            />
            <Flex
              position="absolute"
              inset="14px"
              borderRadius="full"
              bg="white"
              align="center"
              justify="center"
            >
              <Text color="#374151" fontSize="38px" fontWeight="700">
                75%
              </Text>
            </Flex>
          </Box>
        </Flex>

        <Text color="#a0a5af" fontSize="12px" lineHeight="20px" maxW="28ch" mx="auto" mb="8">
          We create a workout according to demographic profile, activity level and interests
        </Text>

        <NextLink href="/dashboard">
          <Button
            w="full"
            h="48px"
            borderRadius="6px"
            bg="danger.400"
            color="white"
            fontSize="15px"
            fontWeight="500"
            _hover={{ bg: "#e33636" }}
          >
            Start Training
          </Button>
        </NextLink>
      </Box>
    </Box>
  );
}
