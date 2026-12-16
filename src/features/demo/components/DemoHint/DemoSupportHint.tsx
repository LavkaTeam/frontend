import { demoCopy } from '../../model/demoCopy';
import DemoHint from './DemoHint';

interface DemoSupportHintProps {
  // How long the demo keeps a message.
  hours: number;
  // 'sent' is the note on the success panel.
  moment: 'form' | 'sent';
}

const DemoSupportHint = ({ hours, moment }: DemoSupportHintProps) => (
  <DemoHint>{demoCopy.hints.support[moment](hours)}</DemoHint>
);

export default DemoSupportHint;
