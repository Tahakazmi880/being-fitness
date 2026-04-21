"use client";

import {
  Alert,
  Box,
  Button,
  Flex,
  Grid,
  Input,
  Stack,
  Text,
} from "@chakra-ui/react";
import NextLink from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { BrandLogo } from "@/components/brand-logo";

const GoogleIcon = () => (
  <svg viewBox="0 0 48 48" width="18px" height="18px">
    <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12c0-6.627,5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24c0,11.045,8.955,20,20,20c11.045,0,20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z"/>
    <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z"/>
    <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.202,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z"/>
    <path fill="#1976D2" d="M43.611,20.083H42V20H24v8h11.303c-0.792,2.237-2.231,4.166-4.087,5.571c0.001-0.001,0.002-0.001,0.003-0.002l6.19,5.238C36.971,39.205,44,34,44,24C44,22.659,43.862,21.35,43.611,20.083z"/>
  </svg>
);

function AuthMachinePreview() {
  return (
    <Box
      position="relative"
      h="100%"
      minH={{ base: "320px", md: "420px", lg: "640px" }}
      overflow="hidden"
      borderRadius={{ base: "20px", lg: "2px" }}
      bg="#080808"
      boxShadow="inset 0 1px 0 rgba(255,255,255,0.04)"
    >
      <Box position="absolute" insetX="17%" top={{ base: "28px", md: "32px" }} h="3px" rounded="full" bg="linear-gradient(to right, #60656d, #f3f4f6, #535861)" />
      <Box position="absolute" left="23%" top="36px" h="78%" w={{ base: "8px", md: "10px" }} rounded="full" bg="linear-gradient(180deg, #656a72, #17181c)" />
      <Box position="absolute" right="23%" top="36px" h="78%" w={{ base: "8px", md: "10px" }} rounded="full" bg="linear-gradient(180deg, #656a72, #17181c)" />
      <Box position="absolute" left="29%" top="26%" h="34%" w="5px" rounded="full" bg="linear-gradient(180deg, #ff615d, #9f1717)" />
      <Box position="absolute" right="29%" top="26%" h="34%" w="5px" rounded="full" bg="linear-gradient(180deg, #ff615d, #9f1717)" />
      <Box position="absolute" left="23%" top="31%" h="14px" w="18%" roundedRight="full" bg="#121317" boxShadow="inset 0 0 0 1px rgba(255,255,255,0.04)" />
      <Box position="absolute" right="23%" top="31%" h="14px" w="18%" roundedLeft="full" bg="#121317" boxShadow="inset 0 0 0 1px rgba(255,255,255,0.04)" />
      <Box position="absolute" left="50%" top="46%" transform="translateX(-50%)" h="24%" w="13%" rounded="16px" bg="linear-gradient(180deg, #ff5f59, #d92020)" boxShadow="0 10px 24px rgba(255,77,77,0.28)" />
      <Box position="absolute" left="50%" top="67%" transform="translateX(-50%)" h="8%" w="20%" rounded="14px" bg="linear-gradient(180deg, #ff5f59, #d92020)" boxShadow="0 10px 24px rgba(255,77,77,0.2)" />
      <Box position="absolute" left="50%" bottom="9%" transform="translateX(-50%)" h="6px" w="38%" rounded="full" bg="linear-gradient(to right, #4a4e56, #8a9098, #3d4149)" />
      <Text position="absolute" bottom="7%" left="24px" fontSize="10px" fontWeight="600" textTransform="uppercase" letterSpacing="0.3em" color="whiteAlpha.400">
        Image Area
      </Text>
      <Box position="absolute" insetX="0" bottom="0" h="64px" bgGradient="linear(to-t, whiteAlpha.100, transparent)" />
    </Box>
  );
}

type AuthScreenProps = {
  mode: "signin" | "signup";
};

type AuthFormState = {
  name: string;
  username: string;
  email: string;
  password: string;
  confirmPassword: string;
  profilePicture: string;
};

const initialState: AuthFormState = {
  name: "",
  username: "",
  email: "",
  password: "",
  confirmPassword: "",
  profilePicture: "",
};

export function AuthScreen({ mode }: AuthScreenProps) {
  const isSignup = mode === "signup";
  const router = useRouter();
  const [form, setForm] = useState<AuthFormState>(initialState);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fields = useMemo(
    () =>
      isSignup
        ? [
            { key: "name", label: "Full Name", placeholder: "Enter your full name", type: "text" },
            { key: "username", label: "Username", placeholder: "Choose a username", type: "text" },
            { key: "email", label: "Email", placeholder: "Example@gmail.com", type: "email" },
            { key: "profilePicture", label: "Profile Image URL", placeholder: "https://example.com/avatar.jpg", type: "url" },
            { key: "password", label: "Password", placeholder: "At least 8 characters", type: "password" },
            { key: "confirmPassword", label: "Confirm Password", placeholder: "Re-enter password", type: "password" },
          ]
        : [
            { key: "email", label: "Email", placeholder: "Example@gmail.com", type: "email" },
            { key: "password", label: "Password", placeholder: "At least 8 characters", type: "password" },
          ],
    [isSignup],
  );

  const handleChange = (key: keyof AuthFormState, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLDivElement>) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const endpoint = isSignup ? "/api/auth/signup" : "/api/auth/signin";
      const payload = isSignup
        ? form
        : {
            email: form.email,
            password: form.password,
          };

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
      }

      router.push(isSignup ? "/onboarding/gender" : "/dashboard");
      router.refresh();
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box minH="100vh" bg="#e9e9e9" position="relative" display="flex" alignItems="center" justifyContent="center" px={{ base: "16px", sm: "24px" }} py={{ base: "24px", lg: "40px" }}>
      {/* Dimmed backdrop to simulate modal overlay like Pinterest */}
      <Box position="fixed" inset="0" bg="rgba(0,0,0,0.6)" zIndex="0" />
      
      <Grid position="relative" zIndex="1" mx="auto" w="full" maxW={isSignup ? "480px" : "960px"} minH={{ base: "auto", lg: isSignup ? "auto" : "640px" }} templateColumns={{ base: "1fr", lg: isSignup ? "1fr" : "1fr 1fr" }} overflow="hidden" borderRadius="32px" bg="white" boxShadow="0 25px 50px -12px rgba(0, 0, 0, 0.4)">
        <Flex align="center" justify="center" px={{ base: "24px", sm: "40px", md: "50px" }} py={{ base: "40px", md: "48px" }}>
          <Box w="full" maxW="320px" mx="auto">
            <Flex direction="column" align="center" mb={{ base: "24px", md: "32px" }} textAlign="center">
              <Box mb="16px">
                <BrandLogo width={120} height={42} />
              </Box>

              <Text as="h1" fontSize={{ base: "28px", sm: "32px" }} fontWeight="600" lineHeight="1.2" letterSpacing="-0.5px" color="#111111">
                {isSignup ? "Create your account" : "Welcome Back"}
              </Text>
              <Text mt="8px" fontSize="14px" color="#666666" fontWeight="400" lineHeight="1.4">
                {isSignup
                  ? "Create your profile and start managing workouts, nutrition, and progress securely."
                  : "Sign in securely to continue your fitness journey and access your personalized dashboard."}
              </Text>
            </Flex>

            {error ? (
              <Alert.Root status="error" mb="16px" rounded="16px" border="1px solid #fecaca" bg="#fff1f2">
                <Alert.Indicator color="#E60023" />
                <Alert.Content>
                  <Alert.Description color="#E60023" fontSize="14px">{error}</Alert.Description>
                </Alert.Content>
              </Alert.Root>
            ) : null}

            <Stack as="form" gap="12px" onSubmit={handleSubmit}>
              {fields.map((field) => {
                const key = field.key as keyof AuthFormState;
                return (
                  <Box key={field.key}>
                    <Text mb="4px" fontSize="12px" fontWeight="400" color="#111111" px="4px">
                      {field.label}
                    </Text>
                    <Input
                      type={field.type}
                      value={form[key]}
                      onChange={(event) => handleChange(key, event.target.value)}
                      placeholder={field.placeholder}
                      h="48px"
                      borderRadius="16px"
                      borderColor="#cdcdcd"
                      borderWidth="2px"
                      bg="white"
                      color="#111111"
                      fontSize="15px"
                      px="16px"
                      _placeholder={{ color: "#767676", fontSize: "15px" }}
                      _hover={{ borderColor: "#a5a5a5" }}
                      _focusVisible={{
                        borderColor: "#111111",
                        boxShadow: "0 0 0 4px rgba(17,17,17,0.1)",
                        outline: "none",
                      }}
                    />
                  </Box>
                );
              })}

              {!isSignup ? (
                <Flex justify="flex-start" pt="2px">
                  <NextLink href="/forgot-password">
                    <Box as="span" fontSize="14px" fontWeight="600" color="#111111" px="4px" _hover={{ textDecoration: "underline" }}>
                      Forgot your password?
                    </Box>
                  </NextLink>
                </Flex>
              ) : null}

              <Button type="submit" mt="8px" h="48px" borderRadius="full" bg="#E60023" color="white" fontSize="15px" fontWeight="600" _hover={{ bg: "#ad081b" }} loading={loading}>
                {isSignup ? "Continue" : "Log in"}
              </Button>
            </Stack>

            <Text my="16px" textAlign="center" fontSize="14px" fontWeight="600" color="#111111">
              OR
            </Text>

            <Stack gap="10px">
              <Button type="button" variant="outline" h="48px" justifyContent="center" gap="10px" borderRadius="full" borderColor="#cdcdcd" borderWidth="2px" bg="white" color="#111111" fontSize="15px" fontWeight="600" _hover={{ bg: "#f1f1f3" }}>
                <Flex h="24px" w="24px" align="center" justify="center">
                  <GoogleIcon />
                </Flex>
                Continue with Google
              </Button>
            </Stack>

            <Text mt="24px" textAlign="center" fontSize="12px" color="#767676" lineHeight="1.6">
              {isSignup ? "Already have an account? " : "Not on Being Fitness yet? "}
              {isSignup ? (
                <NextLink href="/signin">
                  <Box as="span" fontWeight="600" color="#111111" _hover={{ textDecoration: "underline" }}>
                    Log in
                  </Box>
                </NextLink>
              ) : (
                <NextLink href="/signup">
                  <Box as="span" fontWeight="600" color="#111111" _hover={{ textDecoration: "underline" }}>
                    Sign up
                  </Box>
                </NextLink>
              )}
            </Text>
          </Box>
        </Flex>

        {!isSignup && (
          <Flex display={{ base: "none", lg: "flex" }} align="center" justify="center" p="20px" bg="#f1f1f1">
            <Flex w="full" h="full" bg="white" borderRadius="32px" position="relative" direction="column" align="center" justify="center" px="32px">
               <Box w="100%" h="320px" bg="white" borderRadius="16px" boxShadow="0 10px 30px rgba(0,0,0,0.08)" overflow="hidden">
                 <AuthMachinePreview />
               </Box>
               <Text mt="40px" fontSize="20px" fontWeight="600" color="#111111">Log in powerfully</Text>
               <Text mt="8px" fontSize="14px" color="#111111" textAlign="center">Use your customized dashboard to access programs and nutrition safely.</Text>
            </Flex>
          </Flex>
        )}
      </Grid>
    </Box>
  );
}
