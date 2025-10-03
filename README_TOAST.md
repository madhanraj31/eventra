# Toast Usage

Import and call the hook anywhere inside the <ToastProvider>:

\`\`\`tsx
import { useToast } from '@/context/ToastContext'

const toast = useToast()
toast({ title: 'KYC approved', message: 'Organizer verified', status: 'success', duration: 5000 })
\`\`\`

Statuses: success, error, warning, info. Toasts auto-dismiss after duration and can be dismissed via the × button.
