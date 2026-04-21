"use client";

import { Alert, Box, Button, Input, Stack, Text } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function ResetPasswordForm({ token }: { token: string }) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLDivElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, password, confirmPassword }),
      });

      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message || "Unable to reset password");
      }

      setMessage("Password updated successfully. Redirecting to sign in...");
      setTimeout(() => {
        router.push("/signin");
        router.refresh();
      }, 1200);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to reset password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Stack gap="6" as="form" onSubmit={handleSubmit}>
      {message ? (
        <Alert.Root status="success" rounded="12px" border="1px solid #bbf7d0" bg="#f0fdf4">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description>{message}</Alert.Description>
          </Alert.Content>
        </Alert.Root>
      ) : null}

      {error ? (
        <Alert.Root status="error" rounded="12px" border="1px solid #fecaca" bg="#fff1f2">
          <Alert.Indicator />
          <Alert.Content>
            <Alert.Description>{error}</Alert.Description>
          </Alert.Content>
        </Alert.Root>
      ) : null}

      <Box>
        <Text mb="8px" fontSize="12px" fontWeight="500" color="#1f2937">
          New Password
        </Text>
        <Input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Enter Your New Password"
          h="42px"
          borderRadius="6px"
          borderColor="#d8dbe2"
          bg="white"
          color="#1f2937"
          fontSize="12px"
          _placeholder={{ color: "#b0b4bd" }}
        />
      </Box>

      <Box>
        <Text mb="8px" fontSize="12px" fontWeight="500" color="#1f2937">
          Confirm Password
        </Text>
        <Input
          type="password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          placeholder="Re Enter Your New Password"
          h="42px"
          borderRadius="6px"
          borderColor="#d8dbe2"
          bg="white"
          color="#1f2937"
          fontSize="12px"
          _placeholder={{ color: "#b0b4bd" }}
        />
      </Box>

      <Button
        type="submit"
        h="44px"
        borderRadius="6px"
        bg="danger.400"
        color="white"
        fontSize="13px"
        fontWeight="500"
        _hover={{ bg: "#e33636" }}
        loading={loading}
      >
        Update Password
      </Button>
    </Stack>
  );
}
