import { Alert, AlertIcon, Box, Heading, Text, VStack } from "@chakra-ui/react";
import { useSearchParams } from "react-router-dom";

export default function Biometric() {
    const [searchParams] = useSearchParams();
    const email = searchParams.get("email");

    const isInvalid = !email || email.trim() === "";

    return (
        <Box p={{ base: 4, md: 10 }}>
            <VStack spacing={6} align="start">
                <Heading size="xl">Biometric Verification</Heading>
                <Text fontSize="lg">
                    Welcome to the Biometric Verification section.
                </Text>

                {isInvalid ? (
                    <Alert status="error" rounded="2xl" shadow="sm" w="full">
                        <AlertIcon />
                        Missing or empty <strong>&nbsp;challenge&nbsp;</strong> parameter in the URL.
                    </Alert>
                ) : (
                    <Box
                        p={4}
                        bg="gray.50"
                        rounded="2xl"
                        shadow="sm"
                        w="full"
                        _dark={{ bg: "gray.700" }}
                    >
                        <Heading size="md" mb={2}>
                            Email Received
                        </Heading>
                        <Text>Your email is: {email}</Text>
                    </Box>
                )}
            </VStack>
        </Box>
    );
}
