import { useId } from 'react';
import { Popover } from '../popover/popover';
import { ConfirmPopoverForm } from './confirm-popover-form';
import styles from './confirm-popover.module.css';
import type { ConfirmPopoverProps } from './confirm-popover.types';

export type {
  ConfirmPopoverLabels,
  ConfirmPopoverProps,
  ConfirmPopoverTone,
} from './confirm-popover.types';

/** Caixa ancorada que confirma uma ação com um campo de texto, sem cobrir a tela como o `ConfirmDialog`. */
export function ConfirmPopover({
  open,
  title,
  description,
  fieldLabel,
  placeholder,
  required,
  keyHints,
  requiredMessage,
  confirmLabel,
  cancelLabel,
  tone,
  labels,
  loading,
  error,
  onConfirm,
  onCancel,
  className,
  ...rest
}: ConfirmPopoverProps) {
  const descriptionId = `${useId()}-desc`;
  return (
    <Popover
      {...rest}
      open={open}
      label={title}
      onClose={onCancel}
      closeOnOutside={false}
      aria-describedby={descriptionId}
      className={[styles.root, className].filter(Boolean).join(' ')}
    >
      <h3 className={styles.title}>{title}</h3>
      <p id={descriptionId} className={styles.description}>
        {description}
      </p>
      <ConfirmPopoverForm
        fieldLabel={fieldLabel}
        placeholder={placeholder}
        required={required}
        keyHints={keyHints}
        requiredMessage={requiredMessage}
        confirmLabel={confirmLabel}
        cancelLabel={cancelLabel}
        tone={tone}
        labels={labels}
        loading={loading}
        error={error}
        onConfirm={onConfirm}
        onCancel={onCancel}
      />
    </Popover>
  );
}
