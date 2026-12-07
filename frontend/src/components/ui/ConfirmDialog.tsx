import { Button } from './Button'
import { Modal } from './Modal'

type Props = {
  open: boolean
  title: string
  message: string
  loading?: boolean
  onCancel: () => void
  onConfirm: () => void
}

export function ConfirmDialog({ open, title, message, loading, onCancel, onConfirm }: Props) {
  return (
    <Modal open={open} title={title} onClose={onCancel}>
      <p className="mb-6 text-sm leading-6 text-muted">{message}</p>
      <div className="flex justify-end gap-2">
        <Button variant="secondary" type="button" onClick={onCancel} disabled={loading}>
          Cancelar
        </Button>
        <Button variant="danger" type="button" loading={loading} onClick={onConfirm}>
          Excluir
        </Button>
      </div>
    </Modal>
  )
}
