import { Box, Stack, Text } from "@chakra-ui/react";
import { BrandLogo } from "@/components/brand-logo";
import { ForgotPasswordForm } from "@/components/forgot-password-form";

export default function ForgotPasswordPage() {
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
        maxW="560px"
        rounded={{ base: "24px", md: "18px" }}
        bg="white"
        px={{ base: "24px", sm: "32px", md: "38px" }}
        py={{ base: "28px", sm: "34px", md: "38px" }}
        boxShadow="0 20px 50px rgba(15, 23, 42, 0.12)"
      >
        <Box mb="10" textAlign="center">
          <BrandLogo width={150} height={52} />
        </Box>

        <Stack gap="6">
          <Box>
            <Text
              as="h1"
              color="#202124"
              fontSize={{ base: "28px", sm: "34px" }}
              lineHeight="1"
              fontWeight="500"
              letterSpacing="-0.02em"
              mb="2"
            >
              Forgot password ?
            </Text>
            <Text color="#a0a5af" fontSize="12px" lineHeight="18px" maxW="33ch">
              Enter Your Email And We&apos;ll Send You A Link To Reset Your Password.
            </Text>
          </Box>

          <ForgotPasswordForm />
        </Stack>
      </Box>
    </Box>
  );
}
