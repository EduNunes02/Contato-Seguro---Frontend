import { createContext, type ReactNode, useCallback, useContext, useEffect, useState, } from 'react';

import { App } from 'antd';

import { handleServiceError, hasServiceError } from '@domain/@shared/service.helper'; 
import { UnknownContextError } from '@domain/@shared/unknown-context-error';

import { createInvolvement } from './api/create-involvement.service'; 
import { deleteInvolvement } from './api/delete-involvement.service'; 
import { listInvolvements } from './api/list-involvements.service'; 
import type { Involvement } from './involvement.type';

type Value = { 
    involvements: Involvement.Model[]; 
    isAnonymous: boolean; 
    isLoading: boolean; 
    fetchInvolvements: () => Promise<void>; 
    addInvolvement: (values: Involvement.Values) => Promise<boolean>;
    removeInvolvement: (id: number) => Promise<void>; 
};

type Props = { 
    recordId: number; 
    children: (value: Value) => ReactNode; 
};

// eslint-disable-next-line react-refresh/only-export-components 
export const InvolvementsContext = createContext<Value | null>(null);

export function InvolvementsContextProvider({ recordId, children, }: Props) {
    const [involvements, setInvolvements] = useState<Value['involvements']>([]); 
    const [isAnonymous, setIsAnonymous] = useState(true); 
    const [isLoading, setIsLoading] = useState(true);

    const app = App.useApp();

    const fetchInvolvements = useCallback(async () => {
        setIsLoading(true);

        const response = await listInvolvements(recordId);

        setIsLoading(false);

        if (hasServiceError(response))
            return handleServiceError(app, response);

        setInvolvements(response.data.involvements);
        setIsAnonymous(response.data.is_anonymous);
    }, [app, recordId]);

    useEffect(() => {
        fetchInvolvements();
    }, [fetchInvolvements]);

    const addInvolvement = async (values: Involvement.Values,): Promise<boolean> => {
        const response = await createInvolvement(recordId, values);

        if (hasServiceError(response)) {
            if (!(response instanceof Error) && response.statusCode === 500) {
                app.notification.error({
                    message: 'Não foi possível adicionar o envolvido.',
                    description: 'Ocorreu um problema ao registrar este vínculo. Tente novamente ou entre em contato com o suporte.',
                });

                return false;
            }

            handleServiceError(app, response);
            return false;
        }

        app.notification.success({
            message: 'Envolvimento cadastrado com sucesso!',
        });

        await fetchInvolvements();

        return true;
    };

    const removeInvolvement = async (id: number) => {
        const response = await deleteInvolvement(recordId, id);

        if (hasServiceError(response))
            return handleServiceError(app, response);

        app.notification.success({
            message: 'Envolvimento removido com sucesso!',
        });

        await fetchInvolvements();
    };

    const value: Value = {
        involvements,
        isAnonymous,
        isLoading,
        fetchInvolvements,
        addInvolvement,
        removeInvolvement,
    };

    return (
        <InvolvementsContext.Provider value={value}>
            {children(value)}
        </InvolvementsContext.Provider>
    );
}

// eslint-disable-next-line react-refresh/only-export-components 
export function useInvolvementsContext() { 
    const context = useContext(InvolvementsContext);

    if (!context) {
        throw new UnknownContextError();
    }

    return context;
}