import { DatePicker, Form, Input } from 'antd';

import type { People } from '../people.type';

export type Values = People.Values;

export function PersonFields()
{ 
    return ( 
        <> 
            <Form.Item 
                label="Nome completo" 
                name="name" 
                rules={[ 
                    { required: true, message: 'Informe o nome completo.' }, 
                    { whitespace: true, message: 'Informe um nome válido.' }, 
                ]} 
            > 
                <Input placeholder="Ex.: Ana Silva" maxLength={255} /> 
            </Form.Item>

            <Form.Item
                label="CPF"
                name="cpf"
                rules={[
                    { required: true, message: 'Informe o CPF.' },
                    {
                        pattern: /^\d{11}$/,
                        message: 'O CPF deve conter exatamente 11 números.',
                    },
                ]}
            >
                <Input
                    placeholder="Somente números"
                    maxLength={11}
                    inputMode="numeric"
                />
            </Form.Item>

            <Form.Item
                label="E-mail"
                name="email"
                rules={[
                    { required: true, message: 'Informe o e-mail.' },
                    { type: 'email', message: 'Informe um e-mail válido.' },
                ]}
            >
                <Input placeholder="Ex.: ana@email.com" />
            </Form.Item>

            <Form.Item
                label="Data de nascimento"
                name="birth_date"
                rules={[
                    { required: true, message: 'Informe a data de nascimento.' },
                ]}
            >
                <DatePicker
                    format="DD/MM/YYYY"
                    placeholder="Selecione a data"
                    style={{ width: '100%' }}
                />
            </Form.Item>
        </>
    );
}