import { Request } from '@domain/@shared/request';
import type { Service } from '@domain/@shared/service.type';

import type { People } from '../people.type';

type Data = {
    person: People.Model;
};

type Response =
    | Service.DefaultResponse<Data>
    | Service.ExceptionResponse;

/**
 * @service
 * @route /people/{id}
 * @http GET
 */
export const getPerson = (
    id: People.Model['id'],
): Promise<Response> =>
    Request.get(`/people/${id}`);