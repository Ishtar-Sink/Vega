import { useEffect, useId, useRef, useState } from 'react';
import { Button } from '../button/button';
import { Kbd } from '../kbd/kbd';
import {
  DEFAULT_CANCEL_LABEL,
  DEFAULT_CONFIRM_POPOVER_LABELS,
  DEFAULT_REQUIRED_MESSAGE,
} from './confirm-popover.constants';
import styles from './confirm-popover.module.css';
import type { ConfirmPopoverProps } from './confirm-popover.types';

type ConfirmPopoverFormProps = Pick<
  ConfirmPopoverProps,
  | 'fieldLabel'
  | 'placeholder'
  | 'required'
  | 'keyHints'
  | 'requiredMessage'
  | 'confirmLabel'
  | 'cancelLabel'
  | 'tone'
  | 'labels'
  | 'loading'
  | 'error'
  | 'onConfirm'
  | 'onCancel'
>;

/** Campo e botões da caixa; montado só com ela aberta, para o texto nascer vazio. */
export function ConfirmPopoverForm({
  fieldLabel,
  placeholder,
  required = false,
  keyHints = false,
  requiredMessage = DEFAULT_REQUIRED_MESSAGE,
  confirmLabel,
  cancelLabel = DEFAULT_CANCEL_LABEL,
  tone = 'primary',
  labels,
  loading = false,
  error,
  onConfirm,
  onCancel,
}: ConfirmPopoverFormProps) {
  const texts = { ...DEFAULT_CONFIRM_POPOVER_LABELS, ...labels };
  const messageId = `${useId()}-msg`;
  const fieldRef = useRef<HTMLTextAreaElement>(null);
  const [text, setText] = useState('');
  const [missing, setMissing] = useState(false);
  const message = missing ? requiredMessage : error;

  useEffect(() => {
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    fieldRef.current?.focus();
    return () => previous?.focus();
  }, []);

  function confirm() {
    const value = text.trim();
    if (required && value === '') {
      setMissing(true);
      fieldRef.current?.focus();
      return;
    }
    onConfirm(value);
  }

  return (
    <>
      <textarea
        ref={fieldRef}
        className={styles.field}
        aria-label={fieldLabel}
        placeholder={placeholder}
        value={text}
        onInput={(event) => {
          setText(event.currentTarget.value);
          setMissing(false);
        }}
        aria-required={required || undefined}
        onKeyDown={(event) => {
          if (!keyHints || event.key !== 'Enter' || event.nativeEvent.isComposing) return;
          if (!event.ctrlKey && !event.metaKey) return;
          event.preventDefault();
          if (!loading) confirm();
        }}
        aria-invalid={missing || undefined}
        aria-describedby={message ? messageId : undefined}
      />
      {message ? (
        <p id={messageId} role="alert" className={styles.message}>
          {message}
        </p>
      ) : null}
      <div className={styles.actions}>
        <Button variant="ghost" onClick={onCancel}>
          {cancelLabel}
          {keyHints ? (
            <Kbd aria-hidden="true" className={styles.key}>
              {texts.cancelKey}
            </Kbd>
          ) : null}
        </Button>
        <Button
          variant={tone === 'primary' ? 'primary' : 'secondary'}
          className={tone === 'danger' ? styles.danger : undefined}
          loading={loading}
          onClick={confirm}
        >
          {confirmLabel}
          {keyHints ? (
            <Kbd aria-hidden="true" className={styles.key}>
              {texts.confirmKey}
            </Kbd>
          ) : null}
        </Button>
      </div>
    </>
  );
}
