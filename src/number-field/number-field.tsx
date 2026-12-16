import { useId } from 'react';
import { Button } from '../button/button';
import { DEFAULT_NUMBER_FIELD_LABELS } from './number-field.constants';
import styles from './number-field.module.css';
import type { NumberFieldProps } from './number-field.types';
import { clamp, parse } from './number-field.utils';

export type { NumberFieldLabels, NumberFieldProps } from './number-field.types';

/** Campo numérico com unidade e, com `step`, botões de diminuir e aumentar. */
export function NumberField({
  label,
  help,
  value,
  unit,
  min,
  max,
  step,
  error,
  onChange,
  labels,
  className,
  ...rest
}: NumberFieldProps) {
  const texts = { ...DEFAULT_NUMBER_FIELD_LABELS, ...labels };
  const base = useId();
  const inputId = `${base}-input`;
  const unitId = `${base}-unit`;
  const helpId = `${base}-help`;
  const errorId = `${base}-error`;
  const describedBy = [unit ? unitId : null, help ? helpId : null, error ? errorId : null]
    .filter(Boolean)
    .join(' ');

  return (
    <div {...rest} className={[styles.root, className].filter(Boolean).join(' ')}>
      <label htmlFor={inputId} className={styles.label}>
        {label}
      </label>
      <span className={styles.row}>
        <input
          id={inputId}
          type="number"
          inputMode="numeric"
          step={step ?? 1}
          min={min}
          max={max}
          className={styles.control}
          value={value ?? ''}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy || undefined}
          onInput={(event) => {
            onChange(parse(event.currentTarget.value));
          }}
        />
        {step ? (
          <span className={styles.stepper}>
            <Button
              variant="secondary"
              aria-label={texts.decrease(label)}
              disabled={min !== undefined && (value ?? min) <= min}
              onClick={() => {
                onChange(clamp((value ?? min ?? 0) - step, min, max));
              }}
            >
              −
            </Button>
            <Button
              variant="secondary"
              aria-label={texts.increase(label)}
              disabled={max !== undefined && (value ?? 0) >= max}
              onClick={() => {
                onChange(clamp((value ?? min ?? 0) + step, min, max));
              }}
            >
              +
            </Button>
          </span>
        ) : null}
        {unit ? (
          <span id={unitId} className={styles.unit}>
            {unit}
          </span>
        ) : null}
      </span>
      {help ? (
        <p id={helpId} className={styles.help}>
          {help}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} role="alert" className={styles.error}>
          {error}
        </p>
      ) : null}
    </div>
  );
}
