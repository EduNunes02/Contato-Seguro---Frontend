import { useEffect, useState } from 'react';

import { App, Form, Modal, Select } from 'antd';

import { handleServiceError, hasServiceError } from '@domain/@shared/service.helper'; 
import { listPeople } from '@domain/people/api/list-people.service';
import type { People } from '@domain/people/people.type';

import type { Involvement } from '../involvement.type';
import { useInvolvementsContext } from '../Involvements.context'; 

type Props = { onClose: () => void; };

const TYPE_OPTIONS = [
    { label: 'Relatante', value: 'whistleblower' }, 
    { label: 'Testemunha', value: 'witness' }, 
    { label: 'Vítima', value: 'victim' }, 
    { label: 'Denunciado', value: 'denounced' },
];

export function CreateInvolvementModal({ onClose }: Props) {
    const [people, setPeople] = useState<People.Model[]>([]);

    const [isLoadingPeople, setIsLoadingPeople] = useState(true);
    const [isSending, setIsSending] = useState(false);

    const [form] = Form.useForm<Involvement.Values>();

    const { addInvolvement } = useInvolvementsContext();

    const app = App.useApp();

    useEffect(() => {
        const fetchPeople = async () => {
            const response = await listPeople();

            setIsLoadingPeople(false);

            if (hasServiceError(response))
                return handleServiceError(app, response);

            setPeople(response.data.people);
        };

        fetchPeople();
    }, [app]);

    const onFinish = async (values: Involvement.Values) => {
        setIsSending(true);

        const success = await addInvolvement(values);

        setIsSending(false);

        if (success) {
            onClose();
        }
    };

    return (
        <Modal
            open
            title="Adicionar envolvido"
            onCancel={onClose}
            onOk={form.submit}
            okText="Adicionar"
            cancelText="Cancelar"
            confirmLoading={isSending}
        >
            <Form
                form={form}
                layout="vertical"
                onFinish={onFinish}
                autoComplete="off"
            >
                <Form.Item
                    name="person_id"
                    label="Pessoa"
                    rules={[
                        {
                            required: true,
                            message: 'Selecione uma pessoa.',
                        },
                    ]}
                >
                    <Select
                        showSearch
                        loading={isLoadingPeople}
                        placeholder="Selecione uma pessoa"
                        optionFilterProp="label"
                        options={people.map(person => ({
                            label: person.name,
                            value: person.id,
                        }))}
                    />
                </Form.Item>

                <Form.Item
                    name="type"
                    label="Tipo de envolvimento"
                    rules={[
                        {
                            required: true,
                            message: 'Selecione o tipo de envolvimento.',
                        },
                    ]}
                >
                    <Select
                        placeholder="Selecione o envolvimento"
                        options={TYPE_OPTIONS}
                    />
                </Form.Item>
            </Form>
        </Modal>
    );
}