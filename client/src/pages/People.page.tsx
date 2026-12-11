import { Fragment, useMemo, useState } from 'react';

import { Button, Input, Row, type TableColumnsType, Tag, Typography, } from 'antd';

import { SearchOutlined } from '@ant-design/icons';
import { Show } from '@domain/@shared/Show'; 
import { Table } from '@domain/@shared/Table'; 
import { CreatePersonModal } from '@domain/people/components/CreatePersonModal'; 
import { EditPersonModal } from '@domain/people/components/EditPersonModal'; 
import { PeopleActionsCell } from '@domain/people/components/PeopleActionsCell'; 
import { ViewPersonModal } from '@domain/people/components/ViewPersonModal';
import { PeopleContextProvider } from '@domain/people/People.context'; 
import type { People } from '@domain/people/people.type';

export function PeoplePage() {
    return (
        <PeopleContextProvider>
            {(
                { 
                    people, 
                    isLoading, 
                    isCreateModalVisible, 
                    isEditModalVisible, 
                    setIsCreateModalVisible,
                    isViewModalVisible
                }
            ) => (
                <PeopleContent
                    people={people}
                    isLoading={isLoading}
                    isCreateModalVisible={isCreateModalVisible}
                    isEditModalVisible={isEditModalVisible}
                    isViewModalVisible={isViewModalVisible}
                    setIsCreateModalVisible={setIsCreateModalVisible}
                />
            )}
        </PeopleContextProvider>
    );
}

type ContentProps = {
    people: People.Model[];
    isLoading: boolean;
    isCreateModalVisible: boolean;
    isEditModalVisible: boolean;
    setIsCreateModalVisible: (visible: boolean) => void;
    isViewModalVisible: boolean;
};

function PeopleContent({ people, isLoading, isCreateModalVisible, isEditModalVisible, setIsCreateModalVisible, isViewModalVisible }: ContentProps) {
    const [search, setSearch] = useState('');

    const filteredPeople = useMemo(() => {
        const normalizedSearch = search.trim().toLowerCase();

        if (!normalizedSearch)
            return people;

        return people.filter(person =>
            person.name.toLowerCase().includes(normalizedSearch),
        );
    }, [people, search]);

    const columns: TableColumnsType<People.Model> = [
        {
            title: 'ID',
            dataIndex: 'id',
            render: value => `#${value}`,
        },
        {
            title: 'Nome completo',
            dataIndex: 'name',
        },
        {
            title: 'CPF',
            dataIndex: 'cpf',
            render: () => <Tag color="default">Protegido</Tag>,
        },
        {
            title: 'E-mail',
            dataIndex: 'email',
            render: () => <Tag color="default">Protegido</Tag>,
        },
        {
            title: 'Data de nascimento',
            dataIndex: 'birth_date',
            render: value => new Date(`${value}T00:00:00`).toLocaleDateString('pt-BR'),
        },
        {
            title: 'Ações',
            align: 'center',
            render: (_, person) => <PeopleActionsCell person={person} />,
        },
    ];

    return (
        <Fragment>
            <main>
                <Row
                    justify="space-between"
                    align="middle"
                    gutter={[16, 16]}
                    style={{ marginBottom: 24 }}
                >
                    <Typography.Title level={3}>
                        Pessoas
                    </Typography.Title>

                    <Button
                        type="primary"
                        onClick={() => setIsCreateModalVisible(true)}
                    >
                        Cadastrar pessoa
                    </Button>
                </Row>

                <Input
                    prefix={<SearchOutlined />}
                    placeholder="Pesquisar por nome..."
                    value={search}
                    onChange={event => setSearch(event.target.value)}
                    allowClear
                    style={{ maxWidth: 400, marginBottom: 16 }}
                />

                <Table
                    columns={columns}
                    dataSource={filteredPeople}
                    loading={isLoading}
                />
            </main>

            <Show when={isCreateModalVisible}>
                <CreatePersonModal />
            </Show>

            <Show when={isEditModalVisible}>
                <EditPersonModal />
            </Show>

            <Show when={isViewModalVisible}>
                <ViewPersonModal />
            </Show>
        </Fragment>
    );
}