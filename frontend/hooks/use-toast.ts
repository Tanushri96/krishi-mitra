import { toast as hotToast } from 'react-hot-toast'

interface ToastOptions {
  title?: string
  description?: string
  variant?: 'default' | 'destructive'
  duration?: number
}

export function useToast() {
  const toast = ({
    title,
    description,
    variant = 'default',
    duration = 4000
  }: ToastOptions) => {
    const message = (
      <div className="flex flex-col gap-1">
        {title && <div className="font-semibold">{title}</div>}
        {description && <div className="text-sm opacity-90">{description}</div>}
      </div>
    )

    if (variant === 'destructive') {
      hotToast.error(message, { duration })
    } else {
      hotToast.success(message, { duration })
    }
  }

  return { toast }
}