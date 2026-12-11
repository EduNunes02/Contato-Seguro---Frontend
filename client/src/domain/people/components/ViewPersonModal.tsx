import { Descriptions, Modal, Tag } from 'antd';

import dayjs from 'dayjs';

import { usePeopleContext } from '../People.context';

export function ViewPersonModal()
{
    const { person, setPersonId, setIsViewModalVisible, } = usePeopleContext();

    const close = () => {
        setPersonId(null);
        setIsViewModalVisible(false);
    };

    if (!person) return null;

    return (
        <Modal
            open
            title="Detalhes da pessoa"
            footer={null}
            onCancel={close}
            destroyOnClose
        >
            <Descriptions bordered column={1}>
                <Descriptions.Item label="Nome completo">
                    {person.name}
                </Descriptions.Item>

                <Descriptions.Item label="CPF">
                    {person.cpf}
                </Descriptions.Item>

                <Descriptions.Item label="E-mail">
                    {person.email}
                </Descriptions.Item>

                <Descriptions.Item label="Data de nascimento">
                    {dayjs(person.birth_date).format('DD/MM/YYYY')}
                </Descriptions.Item>

                <Descriptions.Item label="Cadastro">
                    {dayjs(person.created_at).format('DD/MM/YYYY HH:mm')}
                </Descriptions.Item>

                <Descriptions.Item label="Status">
                    <Tag color={person.deleted_at ? 'red' : 'green'}>
                        {person.deleted_at ? 'Excluída' : 'Ativa'}
                    </Tag>
                </Descriptions.Item>
            </Descriptions>
        </Modal>
    );
}