"use client";

import { useDeleteUser } from "@/hooks/useDeleteUsers";
import { Button } from "@heroui/button";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from "@heroui/modal";

type DeleteUserModalProps = {
  userId: string;
};

export default function DeleteUserModal({ userId }: DeleteUserModalProps) {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { handleDeleteUser, error, loading } = useDeleteUser(onClose);

  return (
    <>
      <Button onPress={() => onOpen()} size="sm" color="danger">
        Delete
      </Button>
      <Modal isOpen={isOpen} onClose={onClose}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">
                Are You Sure you Want to Delete?
              </ModalHeader>
              <ModalBody>
                Changes will be permanent and cannot be undone. Do you want to
                proceed?
              </ModalBody>
              <ModalFooter className="flex flex-col">
                <section className="flex gap-2">
                  <Button color="danger" variant="light" onPress={onClose}>
                    Close
                  </Button>
                  <Button
                    color="primary"
                    isLoading={loading}
                    type="submit"
                    onPress={() => handleDeleteUser(userId)}
                  >
                    Delete
                  </Button>
                </section>
                {error && <p className="text-red-500 text-xs">{error}</p>}
              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </>
  );
}
