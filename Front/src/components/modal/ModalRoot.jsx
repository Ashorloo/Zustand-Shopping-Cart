import Modal from "./Modal";
import modalRegistry from "./ModalRegistry";

import useModalStore from "../../store/modalStore";

function ModalRoot() {
  const stack = useModalStore((state) => state.stack);
  const closeModal = useModalStore((state) => state.closeModal);

  return (
    <>
      {stack.map((modal, index) => {

        const CurrentModal = modalRegistry[modal.name];

        if (!CurrentModal) return null;

        return (
          <Modal
            key={index}
            onClose={closeModal}
          >
            <CurrentModal {...modal.props} />
          </Modal>
        );

      })}
    </>
  );
}

export default ModalRoot;