import type { FeedbackStatus } from '@/types/support';

import { FEEDBACK_STATUS, FEEDBACK_STATUSES } from '../model/feedbackDisplay';

import styles from './StatusSwitch.module.css';

interface StatusSwitchProps {
  status: FeedbackStatus;
  disabled: boolean;
  onChange: (status: FeedbackStatus) => void;
}

// Shows the status the server has: it changes only after the server agreed.
const StatusSwitch = ({ status, disabled, onChange }: StatusSwitchProps) => (
  <div className={styles.switch} role='group' aria-label='Status'>
    {FEEDBACK_STATUSES.map((value) => (
      <button
        key={value}
        type='button'
        className={styles.option}
        aria-pressed={value === status}
        disabled={disabled}
        onClick={() => {
          if (value !== status) onChange(value);
        }}
      >
        {FEEDBACK_STATUS[value].label}
      </button>
    ))}
  </div>
);

export { StatusSwitch };
