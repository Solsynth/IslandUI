import type { DriveFile } from './drive'

export type FileUploadStatus = 'queued' | 'uploading' | 'done' | 'error' | 'cancelled'

/** One file in an upload queue. */
export interface FileUploadTask {
  id: string
  name: string
  size: number
  /** 0–100; reaches 100 only when the server has committed the file. */
  progress: number
  status: FileUploadStatus
  error: string
  /** The committed row once `status` is `done`. */
  result?: DriveFile
  /** False when retrying cannot help, such as a file refused before upload. */
  retryable?: boolean
}

/** Every visible string in `FileUpload`. Pass a partial map to translate. */
export interface FileUploadLabels {
  drop: string
  dropActive: string
  dropHint: string
  chooseFiles: string
  chooseFile: string
  queue: string
  queued: string
  uploading: string
  done: string
  failed: string
  cancelled: string
  cancel: string
  retry: string
  remove: string
  clearFinished: string
  summaryActive: string
  summaryDone: string
  summaryFailed: string
  failedUpload: string
  notAccepted: string
  tooLarge: string
  disabledHint: string
}

/** Default English labels; override with the `labels` prop for other locales. */
export const DEFAULT_FILE_UPLOAD_LABELS: FileUploadLabels = {
  drop: 'Drop files here to upload',
  dropActive: 'Drop to upload',
  dropHint: 'Or choose files from this device.',
  chooseFiles: 'Choose files',
  chooseFile: 'Choose file',
  queue: 'Uploads',
  queued: 'Waiting',
  uploading: 'Uploading',
  done: 'Uploaded',
  failed: 'Failed',
  cancelled: 'Cancelled',
  cancel: 'Cancel upload of {name}',
  retry: 'Upload {name} again',
  remove: 'Remove {name} from the list',
  clearFinished: 'Clear finished',
  summaryActive: '{n} uploading',
  summaryDone: '{n} uploaded',
  summaryFailed: '{n} failed',
  failedUpload: 'The upload failed.',
  notAccepted: '{name} is not an accepted file type.',
  tooLarge: '{name} is too large.',
  disabledHint: 'Uploads are unavailable right now.',
}
