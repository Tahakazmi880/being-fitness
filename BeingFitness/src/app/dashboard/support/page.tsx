"use client";

import { Box, Button, Flex, Stack, Text, Textarea, Select, Input, Card, Grid, VStack, HStack } from "@chakra-ui/react";
import { DashboardShell } from "@/components/dashboard-shell";
import { SectionCard } from "@/components/dashboard-page-parts";
import { useState } from "react";

export default function SupportPage() {
  const [feedbackType, setFeedbackType] = useState("general");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [priority, setPriority] = useState("medium");
  const [loading, setLoading] = useState(false);
  const toast = ();

  const submitFeedback = async () => {
    if (!subject.trim() || !message.trim()) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        status: "error",
      });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch("/api/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: feedbackType,
          subject,
          message,
          priority,
        }),
      });

      if (response.ok) {
        toast({
          title: "Success",
          description: "Your feedback has been submitted successfully",
          status: "success",
        });
        // Reset form
        setSubject("");
        setMessage("");
        setFeedbackType("general");
        setPriority("medium");
      } else {
        throw new Error("Failed to submit feedback");
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to submit feedback",
        status: "error",
      });
    } finally {
      setLoading(false);
    }
  };

  const faqs = [
    {
      question: "How do I track my workouts?",
      answer: "Navigate to the Workout section and use the Create Workout feature to log your exercises, sets, and reps.",
    },
    {
      question: "Can I import data from other fitness apps?",
      answer: "Currently, we support manual data entry. We're working on integration features for future updates.",
    },
    {
      question: "How are my nutrition goals calculated?",
      answer: "Your goals are calculated based on your profile information, activity level, and fitness objectives.",
    },
    {
      question: "What should I do if I forget my password?",
      answer: "Use the 'Forgot Password' link on the sign-in page to reset your password via email.",
    },
    {
      question: "How can I export my data?",
      answer: "Visit the Reports section to generate and download PDF, CSV, or JSON exports of your fitness data.",
    },
  ];

  const supportOptions = [
    {
      title: "Email Support",
      description: "Send us an email for detailed assistance",
      contact: "support@beingfitness.com",
      icon: "📧",
    },
    {
      title: "Live Chat",
      description: "Chat with our support team in real-time",
      contact: "Available 9 AM - 6 PM EST",
      icon: "💬",
    },
    {
      title: "Help Center",
      description: "Browse our comprehensive knowledge base",
      contact: "Visit Help Center",
      icon: "📚",
    },
    {
      title: "Community Forum",
      description: "Connect with other users and share tips",
      contact: "Join Community",
      icon: "👥",
    },
  ];

  return (
    <DashboardShell active="support">
      <Stack gap="16px">
        <Box>
          <Text color="#111827" fontSize="20px" fontWeight="700" mb="2">Support & Feedback</Text>
          <Text color="#9ca3af" fontSize="12px">Get help and share your thoughts with us</Text>
        </Box>

        <Grid templateColumns={{ base: "1fr", lg: "1fr 1fr" }} gap="16px">
          {/* Feedback Form */}
          <SectionCard>
            <Text color="#111827" fontSize="16px" fontWeight="700" mb="4">Submit Feedback</Text>

            <Stack gap="4">
              <Box>
                <Text color="#111827" fontSize="12px" fontWeight="600" mb="2">Feedback Type</Text>
                <Select
                  value={feedbackType}
                  onChange={(e) => setFeedbackType(e.target.value)}
                  bg="#f8fafc"
                  borderColor="#e5e7eb"
                >
                  <option value="general">General Feedback</option>
                  <option value="bug">Bug Report</option>
                  <option value="feature">Feature Request</option>
                  <option value="improvement">Improvement Suggestion</option>
                  <option value="other">Other</option>
                </Select>
              </Box>

              <Box>
                <Text color="#111827" fontSize="12px" fontWeight="600" mb="2">Subject *</Text>
                <Input
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Brief description of your feedback"
                  bg="#f8fafc"
                  borderColor="#e5e7eb"
                />
              </Box>

              <Box>
                <Text color="#111827" fontSize="12px" fontWeight="600" mb="2">Priority</Text>
                <Select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value)}
                  bg="#f8fafc"
                  borderColor="#e5e7eb"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </Select>
              </Box>

              <Box>
                <Text color="#111827" fontSize="12px" fontWeight="600" mb="2">Message *</Text>
                <Textarea
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Please provide detailed information about your feedback or issue"
                  bg="#f8fafc"
                  borderColor="#e5e7eb"
                  rows={6}
                />
              </Box>

              <Button
                colorScheme="red"
                onClick={submitFeedback}
                isLoading={loading}
                loadingText="Submitting..."
                w="full"
              >
                Submit Feedback
              </Button>
            </Stack>
          </SectionCard>

          {/* Support Options */}
          <SectionCard>
            <Text color="#111827" fontSize="16px" fontWeight="700" mb="4">Support Options</Text>

            <Stack gap="3">
              {supportOptions.map((option, index) => (
                <Card key={index} p="4" bg="#f8fafc" border="1px solid #e5e7eb" cursor="pointer" _hover={{ bg: "#f1f5f9" }}>
                  <HStack gap="3">
                    <Text fontSize="24px">{option.icon}</Text>
                    <Box flex="1">
                      <Text color="#111827" fontSize="14px" fontWeight="600">
                        {option.title}
                      </Text>
                      <Text color="#6b7280" fontSize="12px" mb="1">
                        {option.description}
                      </Text>
                      <Text color="#ef4444" fontSize="12px" fontWeight="600">
                        {option.contact}
                      </Text>
                    </Box>
                  </HStack>
                </Card>
              ))}
            </Stack>
          </SectionCard>
        </Grid>

        {/* FAQ Section */}
        <SectionCard>
          <Text color="#111827" fontSize="16px" fontWeight="700" mb="4">Frequently Asked Questions</Text>

          <Stack gap="4">
            {faqs.map((faq, index) => (
              <Card key={index} p="4" bg="#f8fafc" border="1px solid #e5e7eb">
                <Box>
                  <Text color="#111827" fontSize="14px" fontWeight="600" mb="2">
                    {faq.question}
                  </Text>
                  <Text color="#6b7280" fontSize="12px">
                    {faq.answer}
                  </Text>
                </Box>
              </Card>
            ))}
          </Stack>
        </SectionCard>

        {/* Contact Information */}
        <SectionCard>
          <Text color="#111827" fontSize="16px" fontWeight="700" mb="4">Contact Information</Text>

          <Grid templateColumns={{ base: "1fr", md: "repeat(2, 1fr)", lg: "repeat(3, 1fr)" }} gap="4">
            <Card p="4" bg="#f8fafc" textAlign="center">
              <Text color="#ef4444" fontSize="20px" mb="2">📧</Text>
              <Text color="#111827" fontSize="14px" fontWeight="600" mb="1">Email</Text>
              <Text color="#6b7280" fontSize="12px">support@beingfitness.com</Text>
            </Card>
            <Card p="4" bg="#f8fafc" textAlign="center">
              <Text color="#ef4444" fontSize="20px" mb="2">📞</Text>
              <Text color="#111827" fontSize="14px" fontWeight="600" mb="1">Phone</Text>
              <Text color="#6b7280" fontSize="12px">1-800-FITNESS</Text>
            </Card>
            <Card p="4" bg="#f8fafc" textAlign="center">
              <Text color="#ef4444" fontSize="20px" mb="2">💬</Text>
              <Text color="#111827" fontSize="14px" fontWeight="600" mb="1">Live Chat</Text>
              <Text color="#6b7280" fontSize="12px">Available 9 AM - 6 PM EST</Text>
            </Card>
          </Grid>
        </SectionCard>
      </Stack>
    </DashboardShell>
  );
}