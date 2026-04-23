"use client";
import { useEditUser } from "@/hooks/useEditUsers";
import { User } from "@/types/user";
import { Button } from "@heroui/button";
import { Input } from "@heroui/input";
import {
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  useDisclosure,
} from "@heroui/modal";

type EditUserModalProps = {
  user: User;
};

export default function EditUserModal({ user }: EditUserModalProps) {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { register, handleSubmit, handleEditUser, error, loading } =
    useEditUser(onClose);

  return (
    <>
      <Button onPress={() => onOpen()} size="sm" color="primary">
        Edit
      </Button>
      <Modal isOpen={isOpen} onClose={onClose}>
        <form
          onSubmit={handleSubmit((data) =>
            handleEditUser({
              id: user.id,
              ...data,
            }),
          )}
        >
          <ModalContent>
            {(onClose) => (
              <>
                <ModalHeader className="flex flex-col gap-1">
                  Edit {user.name}
                </ModalHeader>
                <ModalBody>
                  <Input placeholder="Name" {...register("name")} />
                  <Input placeholder="Email" {...register("email")} />
                  <Input placeholder="Phone" {...register("phone")} />
                </ModalBody>
                <ModalFooter className="flex flex-col">
                  <section className="flex gap-2">
                    <Button color="danger" variant="light" onPress={onClose}>
                      Close
                    </Button>
                    <Button color="primary" isLoading={loading} type="submit">
                      Edit
                    </Button>
                  </section>
                  {error && <p className="text-red-500 text-xs">{error}</p>}
                </ModalFooter>
              </>
            )}
          </ModalContent>
        </form>
      </Modal>
    </>
  );
}
