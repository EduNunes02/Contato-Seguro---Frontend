export namespace People {
    export type Model = {
        id: number;
        name: string;
        cpf: string;
        email: string;
        birth_date: string;
        created_at: string;
        updated_at: string | null;
        deleted_at: string | null;
    };

    export type Values = Pick<
        Model,
        'name' | 'cpf' | 'email' | 'birth_date'
    >;
}