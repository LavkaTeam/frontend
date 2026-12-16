import { fetchData } from './fetchData';

import type {
  SubmitFeedbackRequest,
  SubmitFeedbackResponse,
  SupportConfig,
} from '@/types/support';

export const getSupportConfig = () =>
  fetchData<SupportConfig>('/support/config');

// multipart/form-data: a JSON part "data" and repeated "files" parts.
export const buildFeedbackFormData = ({
  files,
  ...data
}: SubmitFeedbackRequest) => {
  const form = new FormData();

  form.append(
    'data',
    new Blob([JSON.stringify(data)], { type: 'application/json' }),
  );
  files.forEach((file) => form.append('files', file, file.name));

  return form;
};

export const submitFeedback = (request: SubmitFeedbackRequest) =>
  fetchData<SubmitFeedbackResponse>('/support/feedback', {
    method: 'POST',
    body: buildFeedbackFormData(request),
  });
