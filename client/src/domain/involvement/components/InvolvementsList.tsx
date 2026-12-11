import { useState } from 'react';

import { Alert, Button, Popconfirm, Space, Tag, Typography } from 'antd';

import { DeleteOutlined, PlusOutlined } from '@ant-design/icons'; 
import { Show } from '@domain/@shared/Show'; 
import { Table } from '@domain/@shared/Table';

import type { Involvement } from '../involvement.type';
import { useInvolvementsContext } from '../Involvements.context'; 
import { CreateInvolvementModal } from './CreateInvolvementModal';

const TYPE_LABELS: Record<Involvement.Type, string> = { 
    whistleblower: 'Relatante', 
    witness: 'Testemunha', 
    victim: 'Vítima', 
    denounced: 'Denunciado', 
};

export function InvolvementsList() {
    const {
        involvements,
        isAnonymous,
        isLoading,
        removeInvolvement,
    } = useInvolvementsContext();

    const [isCreateModalVisible, setIsCreateModalVisible] = useState(false);
    const [deletingId, setDeletingId] = useState<number | null>(null);

    const handleDelete = async (id: number) => {
        setDeletingId(id);

        await removeInvolvement(id);

        setDeletingId(null);
    };

    const columns = [
        {
            title: 'Pessoa',
            dataIndex: ['person', 'name'],
        },
        {
            title: 'Envolvimento',
            dataIndex: 'type',
            render: (type: Involvement.Type) => (
                <Tag color="blue">{TYPE_LABELS[type]}</Tag>
            ),
        },
        {
            title: 'Ações',
            render: (_: unknown, involvement: Involvement.Model) => (
                <Popconfirm
                    title="Remover envolvimento"
                    description="Deseja realmente remover este vínculo?"
                    okText="Sim"
                    cancelText="Não"
                    okType="danger"
                    onConfirm={() => handleDelete(involvement.id)}
                >
                    <Button
                        danger
                        type="text"
                        icon={<DeleteOutlined />}
                        loading={deletingId === involvement.id}
                        title="Remover envolvimento"
                    />
                </Popconfirm>
            ),
        },
    ];

    return (
        <section>
            <Space
                style={{
                    width: '100%',
                    justifyContent: 'space-between',
                    marginBottom: 16,
                }}
            >
                <Typography.Title level={4}>
                    Pessoas envolvidas
                </Typography.Title>

                <Button
                    type="primary"
                    icon={<PlusOutlined />}
                    onClick={() => setIsCreateModalVisible(true)}
                >
                    Adicionar envolvido
                </Button>
            </Space>

            <Show when={isAnonymous}>
                <Alert
                    message="Relato anônimo"
                    description="Este relato não possui nenhum envolvido identificado como relatante."
                    type="warning"
                    showIcon
                    style={{ marginBottom: 16 }}
                />
            </Show>

            <Show when={!isAnonymous}>
                <Alert
                    message="Relato identificado"
                    description="Este relato possui pelo menos um relatante cadastrado."
                    type="success"
                    showIcon
                    style={{ marginBottom: 16 }}
                />
            </Show>

            <Table
                columns={columns}
                dataSource={involvements}
                loading={isLoading || deletingId !== null}
            />

            <Show when={isCreateModalVisible}>
                <CreateInvolvementModal
                    onClose={() => setIsCreateModalVisible(false)}
                />
            </Show>
        </section>
    );
}