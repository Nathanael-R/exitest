export interface ModalProps {
  isOpen: boolean
  onClose: () => void
  conversationId: string | null
}