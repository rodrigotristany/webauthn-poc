import { Box, Heading, Text, VStack } from "@chakra-ui/react";

export default function Biometric() {
    return (
        <Box p={{ base: 4, md: 10 }}>
            <VStack spacing={6} align="start">
                <Heading size="xl">Biometric Verification</Heading>
                <Text fontSize="lg">
                    Welcome to the Biometric Verification section.
                </Text>

                <Box
                    p={4}
                    bg="gray.50"
                    rounded="2xl"
                    shadow="sm"
                    w="full"
                    _dark={{ bg: "gray.700" }}
                >
                    <Heading size="md" mb={2}>
                        Thank you to be here!
                    </Heading>
                    <Text>
                        We just released our new verification dashboard. Try it out in the
                        “Verify Work” section!
                    </Text>
                </Box>

                <Box
                    p={4}
                    bg="gray.50"
                    rounded="2xl"
                    shadow="sm"
                    w="full"
                    _dark={{ bg: "gray.700" }}
                >
                    <Heading size="md" mb={2}>
                        Community Impact
                    </Heading>
                    <Text>
                        Our community of creators keeps growing! We’ve reached 10,000
                        verified works this month.
                    </Text>
                </Box>
            </VStack>
        </Box>
    );
}
