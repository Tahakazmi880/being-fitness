import { Box, Stack, Text } from "@chakra-ui/react";
import { BrandLogo } from "@/components/brand-logo";
import { ResetPasswordForm } from "@/components/reset-password-form";

type ResetPasswordPageProps = {
  searchParams?: Promise<{
    token?: string;
  }>;
};

export default async function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
  const params = await searchParams;
  const token = params?.token ?? "";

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
              Reset your password
            </Text>
            <Text color="#a0a5af" fontSize="12px" lineHeight="18px" maxW="38ch">
              You&apos;ve Successfully Verified Your Account. Enter New Password Below.
            </Text>
          </Box>

          {token ? (
            <ResetPasswordForm token={token} />
          ) : (
            <Box rounded="12px" border="1px solid #fecaca" bg="#fff1f2" px="14px" py="12px">
              <Text color="#991b1b" fontSize="12px">
                Reset link is missing or invalid. Please request a new password reset email.
              </Text>
            </Box>
          )}
        </Stack>
      </Box>
    </Box>
  );
}
