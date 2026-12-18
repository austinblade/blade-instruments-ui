import { toast } from 'sonner'
import { Button } from '@/components/ui/button'

// Used by the examples on content/components/sonner.mdx. A fence can't call
// toast() at the top level, so each button that raises one lives here.

export function ToastSaved() {
  return (
    <Button variant="outline" onClick={() => toast('Changes saved', { description: 'Your workspace is up to date.' })}>
      Save changes
    </Button>
  )
}

export function ToastTypes() {
  return (
    <>
      <Button variant="outline" size="sm" onClick={() => toast.success('Deployed to production')}>
        Success
      </Button>
      <Button variant="outline" size="sm" onClick={() => toast.info('A new version is available')}>
        Info
      </Button>
      <Button variant="outline" size="sm" onClick={() => toast.warning('Storage is 90% full')}>
        Warning
      </Button>
      <Button variant="outline" size="sm" onClick={() => toast.error('Could not reach the server')}>
        Error
      </Button>
    </>
  )
}

export function ToastUndo() {
  return (
    <Button
      variant="outline"
      onClick={() => toast('Project archived', { action: { label: 'Undo', onClick: () => toast('Project restored') } })}
    >
      Archive project
    </Button>
  )
}

export function ToastPromise() {
  return (
    <Button
      variant="outline"
      onClick={() =>
        toast.promise(new Promise((resolve) => setTimeout(resolve, 1800)), {
          loading: 'Uploading',
          success: 'Upload complete',
          error: 'Upload failed',
        })
      }
    >
      Upload file
    </Button>
  )
}
