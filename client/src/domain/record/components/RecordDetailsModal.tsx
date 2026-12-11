import { Descriptions, Divider, Modal, Tag, Typography } from 'antd';

import { InvolvementsList } from '@domain/involvement/components/InvolvementsList';
import { InvolvementsContextProvider } from '@domain/involvement/Involvements.context'; 

import type { Record } from '../record.type';

type Props = { record: Record.Model; onClose: () => void; };

const STATUS_LABELS: {[key in Record.Status]: string;} = {
    awaiting_investigation: 'Aguardando investigação', 
    investigation_in_progress: 'Investigação em andamento', 
    resolved: 'Resolvido', 
    archived: 'Arquivado', 
};

export function RecordDetailsModal({ record, onClose }: Props) { 
    return (
        <Modal 
            open 
            title={`Relato #${record.id}`} 
            footer = { null} 
            onCancel = { onClose } 
            width = { 800} > 
            
            <Descriptions 
                bordered column={1}
            >
                <Descriptions.Item label="Título"> 
                    {record.title}
                </Descriptions.Item>

                <Descriptions.Item label="Descrição">
                    {record.description}
                </Descriptions.Item>

                <Descriptions.Item label="Status">
                    <Tag color="blue">
                        {STATUS_LABELS[record.status]}
                    </Tag>
                </Descriptions.Item>

                <Descriptions.Item label="Data de cadastro">
                    {new Date(record.created_at).toLocaleDateString('pt-BR')}
                </Descriptions.Item>
            </Descriptions>

            <Divider />

            <Typography.Title level={4}>
                Envolvidos
            </Typography.Title>

            <InvolvementsContextProvider recordId={record.id}>
                {() => <InvolvementsList />}
            </InvolvementsContextProvider>
        </Modal >
    );
}