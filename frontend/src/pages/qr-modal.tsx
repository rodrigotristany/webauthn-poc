import {
    Modal,
    ModalOverlay,
    ModalContent,
    ModalHeader,
    ModalBody,
    ModalFooter,
    ModalCloseButton,
    Button,
    Image,
    Text,
    useDisclosure,
} from "@chakra-ui/react";

export default function QRModal({ email, sessionId, onCloseComplete }) {
    const { isOpen, onClose } = useDisclosure();
    const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(
        `https://sgtlxnqd-5173.brs.devtunnels.ms/biometric?email=${email}&sessionId=${sessionId}`
    )}&size=200x200`;

    const handleClose = () => {
        onClose();
        if (onCloseComplete) onCloseComplete();
    };

    return (
        <Modal isOpen={true} onClose={handleClose} isCentered>
            <ModalOverlay />
            <ModalContent>
                <ModalHeader textAlign="center">Scan this QR code</ModalHeader>
                <ModalCloseButton />
                <ModalBody textAlign="center">
                    <Text mb={4}>Use your mobile device to scan the QR code below.</Text>
                    {qrCodeUrl && <Image src={qrCodeUrl} alt="QR Code" mx="auto" />}
                </ModalBody>
                <ModalFooter justifyContent="center">
                    <Button colorScheme="blue" onClick={handleClose}>
                        Close
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    );
}