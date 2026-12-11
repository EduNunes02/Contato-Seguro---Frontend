import { useState } from 'react';

import { App, Button, Popconfirm, Space } from 'antd';

import { DeleteOutlined, EditOutlined, EyeOutlined } from '@ant-design/icons'; 
import { handleServiceError, hasServiceError } from '@domain/@shared/service.helper'; 
import { sleep } from '@domain/@shared/sleep';

import { deletePerson } from '../api/delete-person.service'; 
import { usePeopleContext } from '../People.context';
import type { People } from '../people.type'; 

type Props = { person: People.Model; };

export function PeopleActionsCell({ person }: Props) {
    const [isPopconfirmVisible, setIsPopconfirmVisible] = useState(false); 
    const [isSending, setIsSending] = useState(false);

    const {
        setPersonId,
        setIsEditModalVisible,
        setIsViewModalVisible,
        fetchPeople,
    } = usePeopleContext();

    const app = App.useApp();

    const handleEdit = () => {
        setPersonId(person.id);
        setIsEditModalVisible(true);
    };

    const handleView = () => {
        setPersonId(person.id);
        setIsViewModalVisible(true);
    };

    const handleDelete = async () => {
        setIsSending(true);

        const response = await deletePerson(person.id);

        await sleep(500);

        setIsSending(false);

        if (hasServiceError(response))
            return handleServiceError(app, response);

        app.notification.success({
            message: 'Pessoa excluída com sucesso!',
        });

        setIsPopconfirmVisible(false);
        await fetchPeople();
    };

    return (
        <Space size="middle">
            <Button
                type="text"
                icon={<EyeOutlined />}
                title="Visualizar"
                onClick={handleView}
            />
            
            <Button
                type="text"
                icon={<EditOutlined />}
                title="Editar"
                onClick={handleEdit}
            />

            <Popconfirm
                title="Excluir pessoa"
                description="Tem certeza que deseja excluir esta pessoa?"
                open={isPopconfirmVisible}
                placement="left"
                cancelText="Não"
                okText="Sim"
                okType="danger"
                okButtonProps={{ loading: isSending }}
                onConfirm={handleDelete}
                onCancel={() => setIsPopconfirmVisible(false)}
            >
                <Button
                    type="text"
                    danger
                    icon={<DeleteOutlined />}
                    title="Excluir"
                    onClick={() => setIsPopconfirmVisible(true)}
                />
            </Popconfirm>
        </Space>
    );
}