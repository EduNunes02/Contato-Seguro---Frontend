import { useEffect, useState } from 'react';

import { App, Divider, Form, Modal } from 'antd';

import { handleServiceError, hasServiceError } from '@domain/@shared/service.helper'; 
import { sleep } from '@domain/@shared/sleep';
import dayjs from 'dayjs';

import { updatePerson } from '../api/update-person.service'; 
import { usePeopleContext } from '../People.context'; 
import { PersonFields, type Values } from './PersonFields';

export function EditPersonModal() {
    const [isSending, setIsSending] = useState(false);

    const {
        person,
        setPersonId,
        setIsEditModalVisible,
        fetchPeople,
    } = usePeopleContext();

    const [form] = Form.useForm<Values>();

    const app = App.useApp();

    useEffect(() => {
        if (!person) return;

        form.setFieldsValue({
            ...person,
            birth_date: dayjs(person.birth_date) as never,
        });
    }, [person, form]);

    const close = () => {
        form.resetFields();
        setPersonId(null);
        setIsEditModalVisible(false);
    };

    const onFinish = async (values: Values) => {
        if (!person) return;

        setIsSending(true);

        const response = await updatePerson(person.id, {
            ...values,
            birth_date: dayjs(values.birth_date).format('YYYY-MM-DD'),
        });

        await sleep(500);

        setIsSending(false);

        if (hasServiceError(response))
            return handleServiceError(app, response, error => {
                if (error.statusCode === 409)
                    return 'Este CPF já está cadastrado para outra pessoa.';

                return null;
            });

        app.notification.success({
            message: 'Pessoa atualizada com sucesso!',
        });

        close();
        await fetchPeople();
    };

    return (
        <Modal
            open
            title="Editar pessoa"
            confirmLoading={isSending}
            onOk={form.submit}
            okText="Salvar alterações"
            onCancel={close}
            cancelText="Cancelar"
            destroyOnClose
        >
            <Divider />

            <Form
                form={form}
                onFinish={onFinish}
                name="editPerson"
                layout="vertical"
                autoComplete="off"
            >
                <PersonFields />
            </Form>
        </Modal>
    );
}