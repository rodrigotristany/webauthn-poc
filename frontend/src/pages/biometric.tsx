import { Alert, AlertIcon, Box, Heading, Text, VStack } from "@chakra-ui/react";
import { startRegistration } from "@simplewebauthn/browser";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

export default function Biometric() {
    const [searchParams] = useSearchParams();
    const [message, setMessage] = useState("");
    const email = searchParams.get("email");
    const sessionId = searchParams.get("sessionId");

    const isInvalid = !email || email.trim() === "" || !sessionId || sessionId.trim() === "";

    useEffect(() => {
        const fetchData = async () => {
            try {
                if (isInvalid) {
                    return;
                }
                const challenge = await myfetch("/register", { username: email });
                console.log("Challenge from server:", challenge);
                let signedChallenge = await startRegistration(challenge).catch((error) => {
                    setMessage(error);
                    throw error;
                });

                const verification = await myfetch("/register/complete", signedChallenge);

                if (verification?.verified) {
                    setMessage("Success! You can close this window.");
                } else {
                    setMessage(`<pre>${JSON.stringify(verification)}</pre>`);
                }
            } catch (err) {
                setMessage(err.message || "An unexpected error occurred.");
            }
        };

        fetchData();
    }, []);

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
                        Missing or empty email/sessionId parameter in the URL.
                    </Alert>
                ) : (

                    <Box
                        w="full"
                        backgroundColor={"gray.100"}
                        minH="120px"
                        textAlign="center"
                        fontSize="sm"
                        mt={2}
                    >
                        {message}
                    </Box>
                )}
            </VStack>
        </Box>
    );
}
