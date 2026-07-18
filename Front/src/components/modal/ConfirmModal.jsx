import useModalStore from "../../store/modalStore";

function ConfirmModal() {
  const closeAllModal = useModalStore((state) => state.closeAllModal);
  return (
    <>
      <h1 className="text-center mb-8">اگر مطمئنی روی دکمه پایین کلیک کن</h1>
      <div className="text-center">
        <button
          onClick={() => closeAllModal()}
          className="
        bg-green-700
        text-white
        rounded
        px-4
        py-2
        "
        >
          Confirm
        </button>
      </div>
    </>
  );
}
export default ConfirmModal;
