import {
    Box,
    Button,
    Flex,
    Heading,
    Input,
    VStack,
    Text,
    useColorModeValue,
} from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { SERVER_BASE_URL, WS_URL } from "./config";
import QRModal from "./qr-modal";

export default function WelcomeDesktop() {
    const [sessionId, setSessionId] = useState();
    const [openQRModal, setOpenQRModal] = useState(false);
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");

    useEffect(() => {
        fetch(SERVER_BASE_URL + "/session", { method: "POST" })
            .then(r => r.json())
            .then(d => setSessionId(d.sessionId))
            .catch(e => setMessage("Error creating session: " + e.message));
    }, []);

    useEffect(() => {
        setMessage("Session ID: " + sessionId);
        if (!sessionId) return;
        const ws = new WebSocket(`${WS_URL}?sessionId=${sessionId}`);
        ws.onmessage = e => {
            const msg = JSON.parse(e.data);
            if (msg.event === "done") {
                setMessage(msg.message || "Completed");
                ws.close();
                setOpenQRModal(false);
            }
        };
        return () => ws.close();
    }, [sessionId]);

    const handleLogin = async () => {
        try {
            if (!email) {
                setMessage("Please enter your email.");
                return;
            }

            setMessage("Starting authentication...");
            setOpenQRModal(true);
        } catch (err: any) {
            setMessage(err.message || "An unexpected error occurred.");
        }
    };

    return (
        <Flex
            minH="100vh"
            align="center"
            justify="center"
            bg={useColorModeValue("gray.50", "gray.900")}
            px={4}
        >
            <Box
                bg={useColorModeValue("white", "gray.800")}
                p={8}
                rounded="2xl"
                shadow="lg"
                w={{ base: "100%", sm: "400px" }}
            >
                <VStack spacing={6}>
                    <Heading size="lg" textAlign="center">
                        Welcome DESKTOP
                    </Heading>

                    <Text color={useColorModeValue("gray.600", "gray.300")} fontSize="md" textAlign="center">
                        Sign in to continue or create a new account.
                    </Text>

                    <Input
                        placeholder="Email"
                        type="email"
                        variant="filled"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        focusBorderColor="teal.400"
                    />

                    <Flex w="full" gap={4} pt={2}>
                        <Button colorScheme="teal" flex={1} onClick={handleLogin}>
                            Login
                        </Button>
                    </Flex>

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
                </VStack>
                {openQRModal && <QRModal email={email} sessionId={sessionId} onCloseComplete={() => { }} />}
            </Box>
        </Flex>
    );
}
