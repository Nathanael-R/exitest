export interface ModalProps {
  isOpen: boolean
  onClose: () => void
  therapyId: string | null
}