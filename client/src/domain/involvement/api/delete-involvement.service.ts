import { Request } from '@domain/@shared/request'; 
import type { Service } from '@domain/@shared/service.type';

/**

@service
@route /records/{record_id}/involvements/{id}
@http DELETE */ 
export const deleteInvolvement = (
    recordId: number,
    involvementId: number,
): Promise<Service.DefaultResponse<null> | Service.ExceptionResponse> =>
    Request.delete(`/records/${recordId}/involvements/${involvementId}`,);
