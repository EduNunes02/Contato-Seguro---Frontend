export namespace Involvement {
    export type Type = | 'whistleblower' | 'witness' | 'victim' | 'denounced';

    export type Model = {
        id: number;
        type: Type;
        record_id: number;
        person_id: number;
        created_at: string;
        updated_at: string|null;
        deleted_at: string|null;
        person: {
            id: number;
            name: string;
            cpf: string;
            email: string;
            birth_date: string;
            created_at: string;
            updated_at: string|null;
            deleted_at: string|null;
        };
    };

    export type Values = {
        person_id: number;
        type: Type;
    };

    export type ListResponse = {
        involvements: Model[];
        is_anonymous: boolean;
    };
}