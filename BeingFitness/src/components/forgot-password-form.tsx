"use client";

import { Alert, Box, Button, Input, Stack, Text } from "@chakra-ui/react";
import { useState } from "react";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLDivElement>) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch("/api/auth/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      const data = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(data.message || "Unable to send reset email");
      }

      setMessage("If this email exists, a reset link has been sent.");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to send reset email");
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
          Email
        </Text>
        <Input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="Enter Your Email"
          h="42px"
          borderRadius="6px"
          borderColor="#d8dbe2"
          bg="white"
          color="#1f2937"
          fontSize="12px"
          _placeholder={{ color: "#b0b4bd" }}
          _focusVisible={{
            borderColor: "danger.400",
            boxShadow: "0 0 0 2px rgba(239, 68, 68, 0.1)",
          }}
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
        Send Reset Link
      </Button>
    </Stack>
  );
}
