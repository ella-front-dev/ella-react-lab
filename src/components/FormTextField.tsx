import React from 'react';

import { Input, type InputProps } from '@ella-ds/react';
import { Controller, Control, Path } from 'react-hook-form';

import { FormData } from '@/types/form';

interface FormTextFieldProps {
  name: Path<FormData>;
  control: Control<FormData>;
  label: string;
  placeholder?: string;
  textFieldProps?: Partial<Omit<InputProps, 'label' | 'name' | 'value' | 'onChange' | 'onBlur' | 'ref'>>;
}

export default function FormTextField({
  name,
  control,
  label,
  placeholder,
  textFieldProps = {}
}: FormTextFieldProps) {
  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState }) => (
        <Input
          {...field}
          // FormData에는 날짜·배열 필드도 있어 입력란에는 문자열로 넘긴다
          value={typeof field.value === 'string' ? field.value : ''}
          label={label}
          placeholder={placeholder}
          errorMessage={fieldState.error?.message}
          {...textFieldProps}
        />
      )}
    />
  );
}
