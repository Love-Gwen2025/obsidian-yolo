export type ToolCallRequest = {
  id: string
  name: string
  arguments?: string
  thought_signature?: string // Gemini 2.5/3 专用，用于保持推理上下文
}

export type ToolCallResponse =
  | {
    status:
    | ToolCallResponseStatus.PendingApproval
    | ToolCallResponseStatus.Rejected
    | ToolCallResponseStatus.Running
  }
  | {
    status: ToolCallResponseStatus.Success
    data: {
      type: 'text'
      text: string
    }
  }
  | {
    status: ToolCallResponseStatus.Error
    error: string
  }
  | {
    status: ToolCallResponseStatus.Aborted
  }

export enum ToolCallResponseStatus {
  PendingApproval = 'pending_approval',
  Rejected = 'rejected',
  Running = 'running',
  Success = 'success',
  Error = 'error',
  Aborted = 'aborted',
}
